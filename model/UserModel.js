const mongoose = require("mongoose");

const newProductSchemaRules = {
  name:{
    type:String,
    required:[true,"Kindly Pass the name"],
    unique:[true,"product name should be unique"],
    maxlength:[40,"Your Product name length is more than 40 Characters"]
  },

  price:{
    type:Number,
    required:[true,"Kindly pass the price"],
    validate:{
      validator:function(){
        return this.price > 0;
      },
      message:"Price can't be negative"
    }
  },

  categories:{
    type:[String],
    required:true
  },

  productImages:{
    type:[String]
  },

  averageRating:Number,

  discount:{
    type:Number,
    validate:{
      validator:function(){
        return this.discount < this.price;
      },
      message:"Discount must be less than actual price"
    }
  },

  description:{
    type:String,
    required:[true,"Kindly Add Description"],
    maxlength:[2000,"description cant be bigger than 2000 characters"]
  },

  stock_quantity:{
    type:Number,
    required:[true,"You should enter stock of the product"],
    validate:{
      validator:function(){
        return this.stock_quantity >= 0;
      },
      message:"Stock quantity can't be negative"
    }
  },

  brand:{
    type:String,
    required:[true,"Please Enter the Brand Name"]
  }
}
const productSchema = new mongoose.Schema(newProductSchemaRules);

let validCategories = ["Electronics","Audio","Clothing","Accessories","Fashion","Sports"];

productSchema.pre("save", function(next){

   const product = this;

   const invalidCategoriesArr = product.categories.filter((category)=>{
      return !validCategories.includes(category);
   });

   if(invalidCategoriesArr.length > 0){
      const err = new Error("Products from these categories are not allowed to be sold");
      return next(err);
   }

   next();
});

const ProductModel = mongoose.model("Product",productSchema);

module.exports = ProductModel;