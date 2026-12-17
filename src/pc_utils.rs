use num_traits::Float;
use pointcloud_kdtree::pc_kdtree as pc_kdtree;
use pc_kdtree::{ IKdData, KDTree };

use serde::{Serialize, Deserialize}

#[derive(Clone, Copy, Serialize, Deserialize)]
struct LiDARPoint<'a, T: Float> {
    pos: [T; 3],            // position in x,y,z
    intensity: i32,         // intensity of laser scan, usually [-2048, 2047] for Leica
    color: [u8; 3],         // RGB color coordinate
    hexcolor: &'a str,      // string representation of RGB
    insertion_index: usize  // input index that the point was inserted at
}

impl<'a, T: Float> IKdData<T> for LiDARPoint<'a, T> {
    fn get_value_at_index(&self, index: usize) -> T {
        let value: &T = &self.pos[index];
        
        *value
    }

    fn get_insertion_index(&self) -> usize {

        self.insertion_index
    }

    fn get_position(&self) -> &[T] {

        return &self.pos;
    }
}