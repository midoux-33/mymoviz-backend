var express = require('express');
var router = express.Router();

const key = process.env.OWM_API_KEY
const url = new URL (`https://api.themoviedb.org/3/discover/movie?api_key=${key}`)



router.get('/movies', (req, res) => {
    fetch(url)
    .then(reponse => reponse.json())
    .then(data => res.json({ result : true, movies : data.results}))
})


module.exports = router;
