use laravel::model::model;
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum PhotoStatus {
    Pending,
    Processing,
    Ready,
    Failed,
}

#[model]
#[serde(rename_all = "camelCase")]
pub struct Photo {
    pub id: u64,
    pub original_name: String,
    pub original_path: String,
    pub thumbnail_path: Option<String>,
    #[default]
    pub status: PhotoStatus,
    pub error_message: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
