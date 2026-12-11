use laravel::testing::prelude::*;

#[laravel::test]
async fn the_photo_gallery_page_renders(app: Application) {
    app.get("/").await.assert_ok();
}
