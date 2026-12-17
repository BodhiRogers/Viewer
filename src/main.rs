use actix_files::{Files, NamedFile};
use actix_web::{get, web, middleware};
use actix_web::{App, HttpRequest, HttpResponse, HttpServer, Result, Error};
use actix_web::{dev::BodyEncoding, http::ContentEncoding};
use actix_web::http::Method;

use futures::{future::ok, stream::once};

use std::fs;
use std::fs::File;
//use std::io::prelude::*;
use std::io::Read;
use std::io::BufReader;
use std::path::PathBuf;

use std::env;

mod ws_actor;

async fn index(_req: HttpRequest) -> Result<NamedFile> {
    let path: PathBuf = PathBuf::from("./dist/index.html");
    Ok(NamedFile::open(path)?)
}

async fn indexjs(_req: HttpRequest) -> Result<NamedFile> {
    let path: PathBuf = PathBuf::from("./dist/main.js");
    Ok(NamedFile::open(path)?)
}

async fn mapindex(_req: HttpRequest) -> Result<NamedFile> {
    let path: PathBuf = PathBuf::from("./dist/map.html");
    Ok(NamedFile::open(path)?)
}

async fn mapjs(_req: HttpRequest) -> Result<NamedFile> {
    let path: PathBuf = PathBuf::from("./dist/map.js");
    Ok(NamedFile::open(path)?)
}

/**
#[get("/favicon.ico")]
async fn favicon() -> actix_web::Result<NamedFile> {
    Ok(NamedFile::open("./assets/favicon.ico")?)
}
*/

//#[get("/assets/pointclouds/{folder}/{filename}/")]
async fn pointcloud_file(req: HttpRequest, file: web::Path<(String,String)>) 
    -> Result<HttpResponse, actix_web::Error>
{
    let (folder, filename) = file.into_inner();
    let mut orig_path = format!("./assets/pointclouds/{}/{}", 
                        folder,
                        filename);
    let uncompressed_size = fs::metadata(&orig_path)?.len();

    let mut enc_str = "";

    if let Some(accept_enc) = req.headers().get("accept-encoding") {
        let accept_enc: Vec<&str> = accept_enc.to_str()
            .unwrap()
            .split(", ")
            .collect();

        if accept_enc.contains(&"br") {
            orig_path = format!("{}.br", &orig_path);
            enc_str = "br";
        } else if accept_enc.contains(&"gzip") {
            orig_path = format!("{}.gz", &orig_path);
            enc_str = "gzip";
        }
    }

    let filename = PathBuf::from(&orig_path);

    let file = File::open(&filename)?;
    let bytelength = file.metadata().unwrap().len();

    let method = req.method();
    let body;

    // If we're actually GET-ing the file for render
    if method == Method::GET {
        // Read bytes into memory as Vec<u8>
        let mut reader = BufReader::new(file);
        let mut buffer = Vec::new();
        reader.read_to_end(&mut buffer)?;
        // Transform into actix_web::web::Bytes
        body = once(ok::<_, Error>(web::Bytes::from( buffer )));
    } else { 
        // else we are just responding to a HEAD req with attached headers.
        body = once(ok::<_, Error>(web::Bytes::from( "" )));
    }

    // From HttpResponseBuilder, set remaining content length and type headers
    let resp = HttpResponse::Ok()
        .encoding(ContentEncoding::Identity)
        .set_header("content-encoding", enc_str)
        .set_header("content-type", "text/plain")
        //.set_header("Content-Length", bytelength)
        .set_header("x-content-length", bytelength)
        .set_header("x-file-size", uncompressed_size)
        //.no_chunking(bytelength)
        .streaming(body);
    Ok(resp)
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let mut port = 8080;

    match env::var("PORT") {
        Ok(value) => {
            port = value.parse::<u64>().unwrap();
            println!("Port identified from ENV as {}", port);
        },
        Err(e) => {
            println!("No port was set, using default {}", port);
        }
    }

    HttpServer::new(|| 
        App::new()
            .wrap(middleware::NormalizePath::default())
            .wrap(middleware::Compress::default())
            .route("/", web::get().to(index))
            .route("/main.js/", web::get().to(indexjs))
            .route("/map/", web::get().to(mapindex))
            .route("/map.js/", web::get().to(mapjs))
            //.service(pointcloud_file)
            .service(Files::new("/assets/images", "./assets/images").show_files_listing())
            .service(Files::new("/assets/map_models", "./assets/map_models").show_files_listing())
            .service(Files::new("/assets/skyboxes", "./assets/skyboxes").show_files_listing())
            .service(
                web::resource("/assets/pointclouds/{folder}/{filename}/")
                .route(web::get().to(pointcloud_file))
                .route(web::head().to(pointcloud_file))
            )
    ).bind(format!("0.0.0.0:{}", port))?
    .run()
    .await
}
