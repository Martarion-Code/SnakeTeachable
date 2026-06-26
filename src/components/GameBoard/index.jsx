import React, { useContext, useState, useEffect } from 'react'
import { StoreContext } from '../../context/StoreContext'
import './GameBoard.scss'

import SnakeCanvas from '../SnakeCanvas'
import loadVideo from '../../utilities/camera'
import staticStore from '../../context/staticStore'
import { isInFrame } from '../../utilities/snake'

// Maps the model's class names to a readable direction for console logging.
const directionLabels = {
	'Class 1': 'UP ↑',
	'Class 2': 'RIGHT →',
	'Class 3': 'DOWN ↓',
	'Class 4': 'LEFT ←'
}

function GameBoard () {
	const { actions } = useContext(StoreContext)

	const tmImage = window.tmImage
	const [userWebCam, setUserWebCam] = useState(null)
	const [model, setModel] = useState(null)

	async function loadModel() {
		try {
			const { modelURL, metadataURL } = staticStore.model
			const loadedModel = await tmImage.load(modelURL, metadataURL)
			setModel(loadedModel)
		} catch (err) {
			console.warn('Teachable Machine model failed to load. Add your trained model to public/model/. See public/model/README.md.', err)
		}
	}

	async function predictVideo(image) {
		if (model) {
			// @teachablemachine/image returns one { className, probability } per
			// class, in class order (not sorted) — pick the most confident.
			const predictions = await model.predict(image)
			const topPrediction = predictions.reduce((best, current) =>
				current.probability > best.probability ? current : best
			)
			const predictType = topPrediction.className

			const direction = directionLabels[predictType] || predictType
			const confidence = (topPrediction.probability * 100).toFixed(1)
			console.log(`🐍 ${direction}  (${confidence}%)`, predictType)

			if (isInFrame) actions.updateSnakePosition({ predictType })

			predictVideo(userWebCam)
		}
	}

	// load the model (only once as component is mounted)
	useEffect(() => {
		loadModel()
	}, [])

	// load the video (only once as component is mounted)
	useEffect(() => {
		try {
			const video = loadVideo(document.getElementById('userWebCam'))
			video.then((resolvedVideo) => {
				setUserWebCam(resolvedVideo)
			})
		} catch (err) {
			throw err
		}
	}, [])

	// make prediction (as userWebCam and model is set)
	useEffect(() => {
		if (userWebCam) {
			predictVideo(userWebCam)
		}
	}, [userWebCam, model])

	return (
		<div id="GameBoard">
			<div className="info-bar">
				<h1 className="game-title">Teachable Snake</h1>
				<video id="userWebCam"></video>
			</div>
			<div className="main-canvas">
				<SnakeCanvas/>
			</div>
			<div className="btm-bar">
				<ul className="infos">
					<li className="info">Created by <a href="https://www.vinceshao.com/">Vince MingPu Shao</a></li>
					<li className="info">Powered by <a href="https://teachablemachine.withgoogle.com/">Google's Teachable Machine</a></li>
					<li className="info">Source code on <a href="https://github.com/vince19972/TeachableSnake">GitHub</a></li>
				</ul>
			</div>
		</div>
	)
}

export default GameBoard