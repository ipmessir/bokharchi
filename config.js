/* config.js — site settings. FLAT LAYOUT: all files sit in one folder (no sub-folders).
   The publishable key is PUBLIC by design (data is protected by Row Level Security in the SQL file).
   NEVER put a secret key (sb_secret_…), the service_role key or the database password here. */
window.BKH_CONFIG = {
  SITE_URL: 'https://ipmessir.github.io/bokharchi',   // بدون اسلش آخر
  SUPABASE_URL: 'https://tlvfuivrrpkuickxenaf.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_QhYf0jFpHgWf4TsawF3wzA_Y6PfjJ6Y',
  STORAGE_BUCKET: 'product-images',
  NOTIFY_DELAY_SECONDS: 15,  // تاخیر اعلان پس از ذخیره در پنل
  POLL_MS: 6000              // فاصله بررسی اعلان‌ها در سایت
};
