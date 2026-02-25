module.exports = {
  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async up(db, client) {
    db.createCollection('posts');
    await Promise.all([
      db.collection('posts').createIndex({ created_at: -1 }),
      db.collection('posts').createIndex({ updated_at: 1 }),
      db.collection('posts').createIndex({ deleted_at: 1 }),
      db.collection('posts').createIndex({ author: 1 }),
    ]);
  },

  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async down(db, client) {
    db.dropCollection('posts');
  },
};
