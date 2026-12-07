const express = require('express');
const app = express();
const port = 8080;

const artistspath = './data/artists.json';
const galleriespath = './data/galleries.json';
const paintingspath = './data/paintings-nested.json';

const artists = require(artistspath);
const galleries = require(galleriespath);
const paintings = require(paintingspath)

app.get('/api/artists', (req, resp) => {
    resp.json(artists);
})
app.get('/api/galleries', (req, resp) => {
    resp.json(galleries);
})

app.get('/api/paintings', (req, resp) => {
    resp.json(paintings);
})

app.get('/api/painting/:id', (req, resp) => {
    const idtoFind = req.params.id;
    const matches = paintings.filter(painting => painting.paintingID == idtoFind);
    if (matches.length > 0) {
        resp.json(matches[0]);
    } else {
        resp.json({ error: 'painting not found' });
    }
})

app.get('/api/painting/gallery/:id', (req, resp) => {
    const idtoFind = req.params.id;
    const matches = paintings.filter(painting => painting.gallery.galleryID == idtoFind);
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ error: "gallery not found" })
    }
})

app.get('/api/painting/artist/:id', (req, resp) => {
    const idtoFind = req.params.id;
    const matches = paintings.filter(painting => painting.artist.artistID == idtoFind);
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ error: "artist of painting not found" })
    }
})

app.get('/api/painting/year/:min/:max', (req, resp) => {
    const yearmin = req.params.min;
    const yearmax = req.params.max;
    const matches = paintings.filter(painting => (painting.yearOfWork >= yearmin && painting.yearOfWork <= yearmax));
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ error: "painting not found!" })
    }
})

app.get('/api/painting/title/:text', (req, resp) => {
    const paintingTextToFind = req.params.text.toLowerCase()
    const matches = paintings.filter(painting => (painting.title.toLowerCase().includes(paintingTextToFind)));
    if (matches.length > 0) {
        resp.json(matches);
    }
    else {
        resp.json({ error: "painting not found" });
    }
})

app.get('/api/artists/:country', (req, resp) => {
    const countrytoFind = req.params.country.toLowerCase();
    const matches = artists.filter(artist => (artist.Nationality.toLowerCase() == countrytoFind));
    if (matches.length > 0) {
        resp.json(matches);
    }
    else {
        resp.json({ error: "artist not found" })
    }
})

app.get('/api/artists/year/:min/:max/:country', (req, resp) => {
    const yearmin = req.params.min;
    const yearmax = req.params.max;
    const countrytoFind = req.params.country.toLowerCase();
    const matches = artists.filter(artist => ((artist.YearOfBirth >= yearmin && artist.YearOfBirth <= yearmax) && artist.Nationality.toLowerCase() == countrytoFind));
    if (matches.length > 0) {
        resp.json(matches);
    }
    else {
        resp.json({ error: "artist not found" });
    }
})

app.get('/api/galleries/:country', (req, resp) => {
    const countrytoFind = req.params.country.toLowerCase();
    const matches = galleries.filter(gallery => gallery.GalleryCountry.toLowerCase() == countrytoFind);
    if (matches.length > 0) {
        resp.json(matches)
    }
    else {
        resp.json({ error: "gallery not found" })
    }
})



app.listen(port);
console.log("listening on port " + port);