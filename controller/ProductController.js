const {getAllFactory, createFactory, getByIdFactory, deleteByIdFactory} = require("../utility/crudFactory");
const ProductModel = require("../model/ProductModel");

const createProductHandler = createFactory(ProductModel);
const getAllProductsHandler = getAllFactory(ProductModel);
const getProductById = getByIdFactory(ProductModel);    
const deleteProductById = deleteByIdFactory(ProductModel);

module.exports = {
    createProductHandler,
    getAllProductsHandler,
    getProductById,
    deleteProductById
}