
const fs = require('fs');
const miniExpress = require('./miniexpress');
const app = miniExpress();

let movies = JSON.parse(fs.readFileSync('./Data/movies.json'));


function getIdFromUrl(url) {
  const parts = url.split('/');
  return parseInt(parts[parts.length - 1]);
}

app.get('/api/movies', (req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: 'success',
    count: movies.length,
    data: {
      movies: movies
    }
  }));
});

app.get('/api/movies/:id', (req, res) => {
  const id = getIdFromUrl(req.url);
  const movie = movies.find(el => el.id === id);
  if (!movie) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      status: 'fail',
      message: `The movie with ID ${id} is not found`
    }));
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    status: 'success',
    data: { movie }
  }));
});

app.post('/api/movies', (req, res) => {
  const newId = movies[movies.length - 1]?.id + 1 || 1;
  const newData = Object.assign({ id: newId }, req.body);
  movies.push(newData);
  fs.writeFile('./Data/movies.json', JSON.stringify(movies), () => {
    res.writeHead(201, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      data: { movies: newData }
    }));
  });
});

app.patch('/api/movies/:id', (req, res) => {
  const id = getIdFromUrl(req.url);
  const movieToUpdate = movies.find(el => el.id === id);
  if (!movieToUpdate) {
    res.writeHead(401, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      status: 'fail',
      message: `The object with ID ${id} is not found`
    }));
  }

  Object.assign(movieToUpdate, req.body);
  fs.writeFile('./Data/movies.json', JSON.stringify(movies), () => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      data: { movie: movieToUpdate }
    }));
  });
});

app.delete('/api/movies/:id', (req, res) => {
  const id = getIdFromUrl(req.url);
  const movieToDelete = movies.find(el => el.id === id);
  if (!movieToDelete) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      status: 'fail',
      message: `The object with ID ${id} is not found to delete`
    }));
  }

  const index = movies.indexOf(movieToDelete);
  movies.splice(index, 1);
  fs.writeFile('./Data/movies.json', JSON.stringify(movies), () => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      data: { movie: null }
    }));
  });
});


app.listen(3000, () => {
  console.log(`Listening to port 3000...`);
});
