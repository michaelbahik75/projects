import mongoose from 'mongoose'
const blogSchema = new Schema({
// String is shorthand for {type: String}
 title: {
    type: String,
    required: true
 }

    description: String,
    status: Boolean

  }
});

const Category = mongoose.model('Category, CategorySchema');
export default Blog