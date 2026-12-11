use laravel::http::client::Attachment;
use laravel::queue;
use laravel::storage;
use laravel::testing::prelude::*;

use app::jobs::ProcessPhotoThumbnail;
use app::models::{Photo, PhotoStatus};

#[laravel::test]
async fn images_can_be_uploaded(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;
    let queue = queue::fake();

    app.post("/photos")
        .from("/")
        .attach("photos[]", Attachment::fake_image("gradient.png", 640, 480))
        .await
        .assert_redirect_back_without_errors();

    let photo = Photo::query().first().await?.expect("the uploaded photo was stored");

    assert_eq!(photo.original_name, "gradient.png");
    assert_eq!(photo.status, PhotoStatus::Pending);

    disk.assert_exists(&photo.original_path).await;

    queue.assert_pushed_where::<ProcessPhotoThumbnail>(|job| job.photo.id == photo.id);

    Ok(())
}

#[laravel::test]
async fn uploads_reject_files_that_are_not_images(app: Application) -> laravel::Result<()> {
    let _disk = storage::fake("public")?;

    app.post("/photos")
        .from("/")
        .attach("photos[]", Attachment::fake("notes.txt", 10))
        .await
        .assert_invalid(&["photos"]);

    app.assert_database_empty("photos").await;

    Ok(())
}

#[laravel::test]
async fn photos_can_be_deleted_with_their_files(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;

    app.post("/photos")
        .from("/")
        .attach("photos[]", Attachment::fake_image("holiday.png", 800, 600))
        .await
        .assert_redirect_back_without_errors();

    let photo = Photo::query().first().await?.expect("the uploaded photo was stored");

    assert_eq!(photo.status, PhotoStatus::Ready);
    let thumbnail_path = photo.thumbnail_path.clone().expect("the thumbnail was generated");

    app.delete(format!("/photos/{}", photo.id))
        .from("/")
        .await
        .assert_redirect_back_without_errors();

    app.assert_model_missing(&photo).await;

    disk.assert_missing(&photo.original_path).await;
    disk.assert_missing(&thumbnail_path).await;

    Ok(())
}
