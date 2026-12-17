use actix::{ fut, ActorContext, WrapFuture, ContextFutureSpawner, ActorFuture };
//use crate::messages::{Disconnect, Connect, WsMessage, ClientActorMessage};
//use crate::lobby::Lobby; 
use actix::{ Actor, Addr, Running, StreamHandler };
use actix::{ AsyncContext, Handler };
use actix_web_actors::ws;
use actix_web_actors::ws::Message::Text;
use std::time::{ Duration, Instant };
use uuid::Uuid;


const HEARTBEAT_INTERVAL: Duration = Duration::from_secs(5);
const CLIENT_TIMEOUT: Duration = Duration::from_secs(10);

use actix_web::{Result};

// TODO :> Should have some sort of repository pattern here for ensuring the 
//          various point clouds get loaded into memory as kd-trees. 
//          - Consider using a static return-cache? 
//          - Essentially, should return some sort of ContextManager from .NET

pub struct WSActor {
    id: Uuid,
    hb: Instant,
    //map_id: Uuid
}

impl WSActor {
    pub fn new() -> WSActor {
        WSActor {
            id: Uuid::new_v4(),
            hb: Instant::now(),
        }
    }

    pub fn get_id(&self) -> Uuid {
        self.id
    }
}

impl Actor for WSActor {
    type Context = ws::WebsocketContext<Self>;
}

impl WSActor {
    fn hb(&self, ctx: &mut ws::WebsocketContext<Self>) {
        let conn_id = self.get_id();
        ctx.run_interval(HEARTBEAT_INTERVAL, move |act, ctx| {
            if Instant::now().duration_since(act.hb) > CLIENT_TIMEOUT {
                println!("Disconnecting failed heartbeat for {}", conn_id);
                //act.lobby_addr.do_send(Disconnect { id: act.id, room_id: act.room });
                ctx.stop();
                return;
            }

            ctx.ping(b"hi");
        });
    }
}

/// Handler for ws::Message message
impl StreamHandler<Result<ws::Message, ws::ProtocolError>> for WSActor {
    fn handle(
        &mut self,
        msg: Result<ws::Message, ws::ProtocolError>,
        ctx: &mut Self::Context,
    ) {
        match msg {
            Ok(ws::Message::Ping(msg)) => ctx.pong(&msg),
            Ok(ws::Message::Text(text)) => ctx.text(text),
            Ok(ws::Message::Binary(bin)) => ctx.binary(bin),
            _ => (),
        }
    }
}