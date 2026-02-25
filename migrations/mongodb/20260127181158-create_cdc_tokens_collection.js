module.exports = {
  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async up(db, client) {
    await db.createCollection('cdc_tokens');
    await Promise.all([
      db.collection('cdc_tokens').createIndex({ updated_at: 1 }),
      db
        .collection('cdc_tokens')
        .createIndex({ collection: 1 }, { unique: true }),
    ]);
  },

  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async down(db, client) {
    await db.dropCollection('cdc_tokens');
  },
};
