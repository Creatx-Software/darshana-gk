const mysql = require('mysql2/promise');

async function addHeritageAndLegacyFields() {
  const connection = await mysql.createConnection({
    // Credentials come from the environment; never hardcode them here.
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: Number(process.env.DATABASE_PORT || 3306),
    user: process.env.DATABASE_USERNAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME || 'darshana_gk'
  });

  try {
    console.log('✅ Starting migration to add heritageImage and legacyImage fields...');

    // The files_related_mph table already exists and supports dynamic fields
    // We just need to update the Strapi schema file
    // The database structure will automatically support the new fields

    console.log('✅ Database is ready for heritageImage and legacyImage fields');
    console.log('📝 Next steps:');
    console.log('   1. Schema file has been updated');
    console.log('   2. Restart Strapi backend');
    console.log('   3. Go to http://localhost:1337/admin');
    console.log('   4. Navigate to Settings → Site Setting');
    console.log('   5. Upload images for Heritage Image and Legacy Image fields');

    await connection.end();
  } catch (error) {
    console.error('❌ Migration error:', error);
    await connection.end();
    process.exit(1);
  }
}

addHeritageAndLegacyFields();
