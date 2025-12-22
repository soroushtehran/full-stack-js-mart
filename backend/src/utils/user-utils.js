const deleteProperty = (obj, properties, isMongooseDoc = true) => {
  const newObj = isMongooseDoc ? obj.toObject() : obj;

  for (const property of properties) {
    delete newObj[property];
  }

  return newObj;
};

module.exports = {
  deleteProperty,
};
