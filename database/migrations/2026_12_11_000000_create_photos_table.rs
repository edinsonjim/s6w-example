use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("photos", |table| {
            table.id();
            table.string("original_name");
            table.string("original_path");
            table.string("thumbnail_path").nullable();
            table
                .enumeration("status", ["pending", "processing", "ready", "failed"])
                .default("pending");
            table.text("error_message").nullable();
            table.timestamps();

            table.index(["status", "created_at"]);
        })
        .await
}
