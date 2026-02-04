const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const itemSchema = mongoose.Schema(
  {
    item: {
      type: String,
      required: [true, "Can't be empty!"],
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      select: false,
    },
    expiresAt: {
      type: Date,
      required: true,
      default: () => Date.now() + 10 * 60 * 1000, // +10 minutes
      select: false,
      index: true, // make index: needs expiry date verification for each query
    },
    password: {
      type: String,
    },
    url: {
      type: String,
    },
    isText: {
      type: String,
      default: true,
    },
    maxViews: {
      type: Number,
      default: null, // null = unlimited
    },

    viewsLeft: {
      type: Number,
      default: null, // set at creation time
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
  // chain query : greater than current date & num
  this.where({ expiresAt: { $gt: new Date() } });
});

itemSchema.pre('save', async function () {
  if (
    !this.isModified('password') ||
    (this.password && this.password.startsWith('$2b$'))
  )
    return;
  if (this.password) this.password = await bcrypt.hash(this.password, 10);
});

module.exports = mongoose.model('Item', itemSchema);
