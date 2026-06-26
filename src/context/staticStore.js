const staticStore = {}

// Trained with Teachable Machine (Image Project), exported as TensorFlow.js
// and placed in `public/model/`. See public/model/README.md.
staticStore.model = {
	modelURL: process.env.PUBLIC_URL + '/model/model.json',
	metadataURL: process.env.PUBLIC_URL + '/model/metadata.json'
}

export default staticStore