const ImageKit = require("@imagekit/nodejs");

const imageKit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_URL,
});

const uploadFile = async (image, fileName) => {
  const response = await imageKit.files.upload({
    file: image.toString("base64"),
    fileName: fileName,
  });

  return response;
};

module.exports = uploadFile;
