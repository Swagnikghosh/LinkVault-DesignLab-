const mongoose = require('mongoose');

const itemSchema = mongoose.Schema(
  {
    item: {
      type: String,
      required: [true, "Can't be empty!"],
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now(),
      select: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      default: () => Date.now() + 10 * 60 * 1000, // +10 minutes
      select: false,
      index: true, // make index: needs expiry date verification for each query
    },
    url: {
      type: String,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// no need for virtual id
itemSchema.set('id', false);

// QUERY: PRE MIDDLEWARE
// 1. check if expired
itemSchema.pre(/^find/, function () {
  // chain greater than current date filter
  this.where({ expiresAt: { $gt: new Date() } });
});

module.exports = mongoose.model('Item', itemSchema);
