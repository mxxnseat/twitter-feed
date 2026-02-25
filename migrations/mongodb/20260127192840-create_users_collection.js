module.exports = {
  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async up(db, client) {
    db.createCollection('users');
    await Promise.all([
      db.collection('users').createIndex({ created_at: -1 }),
      db.collection('users').createIndex({ updated_at: 1 }),
      db.collection('users').createIndex({ deleted_at: 1 }),
      db.collection('users').createIndex({ username: 1 }, { unique: true }),
      db.collection('users').createIndex({ email: 1 }, { unique: true }),
    ]);
  },

  /**
   * @param db {import('mongodb').Db}
   * @param client {import('mongodb').MongoClient}
   * @returns {Promise<void>}
   */
  async down(db, client) {
    db.dropCollection('users');
  },
};
