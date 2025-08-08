const fs = require('fs');
let content = "This is the simple txt file"
fs.writeFileSync('./files/input.txt', content);


let reading = fs.readFileSync('./input.txt', 'utf-8');
console.log(reading);

 


const fs = require('fs');
fs.readFile('./files/output.txt', 'utf-8', (error1, data1) => {
    console.log(data1);
    fs.readFile('./files/input.txt', 'utf-8', (error2, data2) => {
        console.log(data2);
        fs.writeFile('./files/append.txt', `${data1}\n\n${data2}\n\nCreated at ${new Date()}`, (error3, data3) => {
            console.log('file read and written successfully');
        })
    })
});








const http = require('http');
const server = http.createServer((request, response) => {
    let {query, pathname: path} = url.parse(request.url, true);
    // console.log(x);
    // let path = request.url;
    if (path === '/' || path.toLowerCase() === '/home') {
        response.writeHead(200, {
            'content-type': 'html/text',
            'My-Header': 'Hello, world'
        })
        response.end("this is our home page");
    } else if (path.toLocaleLowerCase() === '/about') {
        response.writeHead(200, {
            'content-type': 'html/text',
            'My-Header': 'Hello, world',
            'Grand-Header': 'blessings'
        })
        response.end('This is our about page!')
    } else if (path.toLocaleLowerCase() === '/contact') {
        response.writeHead(200, {
            'content-type': 'html/text',
            'My-Header': 'Hello, world',
            'Grand-Header': 'blessings'
        })
        response.end('This is the contact page!')
    } else if (path.toLocaleLowerCase() === '/products') {
        if (!query.id){
        response.writeHead(200,{'content-type' : 'application/json'})
        response.end('You are in product page');
        console.log(products);
        } else {
            response.end(`this the product with the ID ${query.id}`);
        }
    } else if (path === '/productList') {
        response.writeHead(200, {'content-type' : 'text/html'})
        response.end(productListhtml);
    }
     else {
        response.writeHead(404, {
            'content-type': 'html/text',
            'My-Header': 'Hello, world',
            'Grand-Header': 'blessings'
        })
        response.end("error 404: no page found! :(")
    }
    console.log('A new request recieved');
})                
        // start the server
        
server.listen(3000, '127.0.0.1', () => {
    console.log('server has started')
});        





const events = require('events');
let myEmitter = new events.EventEmitter();
myEmitter.on('userCreated', (id, name) => {
    console.log(`A new user ${name} with ID ${id} is created`)
});

myEmitter.on('userCreated', (id, name) => {
    console.log(`A new user ${name} with ID ${id} is added to the database`)
});

myEmitter.emit('userCreated', 101, 'john');





const fs = require('fs');                
const http = require('http');
const server = http.createServer();
server.on('request', (request, response) => {
let rs = fs.createReadStream('./files/one_million_words.txt')
rs.on('data', (chunk) => {
    response.write(chunk);
    response.end();
});
rs.on('error', (error) => {
    response.end(error.message)
});
});                

server.listen(8000, '127.0.0.1', () => {
    console.log('server has started')
});                





const fs = require('fs');
const http = require('http');
const server = http.createServer();
server.on('request', (req, res) => {
let rs = fs.createReadStream('./files/one_million_words.txt')
    rs.pipe(res);
});                

server.listen(8000, '127.0.0.1', () => {
    console.log('server has started')
});                








const fs = require('fs');
const express = require('express');
let app = express();

app.use(express.json());

let movies = JSON.parse(fs.readFileSync('./Data/movies.json'));
app.get('/api/movies', (req, res) => {
        res.status(200).json({
                status: 'success',
                count : movies.length,
                data:{
                        movies : movies
                }
        })
});


app.get('/api/movies/:id', (req, res) => {
        let id = req.params.id * 1;
       let movie = movies.find(el => el.id === id);
        if (!movie) {
                return res.status(404).json({
                        status : 'fail',
                        message : `The movie with ID ${id} is not found`
                })
        }  
                res.status(200).json({
                        status : 'success',
                        data : {
                                movie : movie
                        }
         })
})

app.post('/api/movies', (req, res) => {
        let newId = movies[movies.length - 1].id + 1;
        let newData = Object.assign({id : newId}, req.body);
        movies.push(newData)
        fs.writeFile('./Data/movies.json', JSON.stringify(movies), (error) => {
                res.status(201).json({
                        status : 'success',
                        data : {
                                movies: newData
                        }
                })
        })
})


app.patch('/api/movies/:id', (req, res) => {
        let id = req.params.id * 1 ;
        let movieToUpdate = movies.find(el => el.id === id);
        if (!movieToUpdate) {
                return res.status(401).json({
                        status : 'fail',
                        message : `the object with ID ${id} is not found`
                })
        }
       let index = movies.indexOf(movieToUpdate);
       Object.assign(movieToUpdate, req.body);
       movies[index] = movieToUpdate;
       fs.writeFile('./Data/movies.json', JSON.stringify(movies), (err) => {
        res.status(200).json({
                status: 'success',
                data : {
                        movie : movieToUpdate
                }
        })
       })
})


app.delete('/api/movies/:id', (req, res) => {
        let id = req.params.id * 1 ;
        let movieToDelete = movies.find(el => el.id === id);
        if (!movieToDelete) {
                return res.status(404).json({
                        status : 'fail',
                        message : `The object with ID ${id} is not found to delete`
                })
        } 
        let index = movies.indexOf(movieToDelete);
        movies.splice(index, 1);
        fs.writeFile('./Data/movies.json', JSON.stringify(movies), (err) => {
                 res.status(401).json({
                status : 'success',
                data : {
                        movie : null
                }
        })
        })
       
})

let port = 3000;
app.listen(port, () => {
        console.log(`server listening to ${port}`)
})                 







const fs = require('fs');
const express = require('express');
let app = express();

app.use(express.json());

let movies = JSON.parse(fs.readFileSync('./Data/movies.json'));

// request handling
let getAllMovies =  (req, res) => {
        res.status(200).json({
                status: 'success',
                count : movies.length,
                data:{
                        movies : movies
                }
        })
}

let getMovie = (req, res) => {
        let id = req.params.id * 1;
       let movie = movies.find(el => el.id === id);
        if (!movie) {
                return res.status(404).json({
                        status : 'fail',
                        message : `The movie with ID ${id} is not found`
                })
        }  
                res.status(200).json({
                        status : 'success',
                        data : {
                                movie : movie
                        }
         })
}

let postMovie = (req, res) => {
        // console.log(req.body);
        let newId = movies[movies.length - 1].id + 1;
        let newData = Object.assign({id : newId}, req.body);
        movies.push(newData)
        fs.writeFile('./Data/movies.json', JSON.stringify(movies), (error) => {
                res.status(201).json({
                        status : 'success',
                        data : {
                                movies: newData
                        }
                })
        })
}

 let patchMovie = (req, res) => {
        let id = req.params.id * 1 ;
        let movieToUpdate = movies.find(el => el.id === id);
        if (!movieToUpdate) {
                return res.status(401).json({
                        status : 'fail',
                        message : `the object with ID ${id} is not found`
                })
        }
       let index = movies.indexOf(movieToUpdate);
       Object.assign(movieToUpdate, req.body);
       movies[index] = movieToUpdate;
       fs.writeFile('./Data/movies.json', JSON.stringify(movies), (err) => {
        res.status(200).json({
                status: 'success',
                data : {
                        movie : movieToUpdate
                }
        })
       })
}

let deleteMovie = (req, res) => {
        let id = req.params.id * 1 ;
        let movieToDelete = movies.find(el => el.id === id);
        if (!movieToDelete) {
                return res.status(404).json({
                        status : 'fail',
                        message : `The object with ID ${id} is not found to delete`
                })
        } 
        let index = movies.indexOf(movieToDelete);
        movies.splice(index, 1);
        fs.writeFile('./Data/movies.json', JSON.stringify(movies), (err) => {
                 res.status(204).json({
                status : 'success',
                data : {
                        movie : null
                }
        })
        })
       
}

// app.get('/api/movies',getAllMovies);
// app.get('/api/movies/:id', getMovie);
// app.post('/api/movies',postMovie);
// app.patch('/api/movies/:id', patchMovie);
// app.delete('/api/movies/:id', deleteMovie);

// route methods 

let moviesRouter = express.Router();
moviesRouter.route('/')
.get(getAllMovies)
.post(postMovie);

moviesRouter.route('/:id')
.get(getMovie)
.patch(patchMovie)
.delete(deleteMovie)

app.use('/api/movies', moviesRouter)

// console.log(app.get('env'));

let port = 3000;
app.listen(port, () => {
        console.log(`server listening to ${port}`)
})                 

                











const express = require('express');
const session = require('express-session');

const app = express();

app.use(session({
  secret: 'my-secret',            // used to sign the session ID cookie
  resave: false,
  saveUninitialized: true
}));

app.get('/', (req, res) => {
  if (req.session.loggedIn) {
    return res.send('You are already logged in');
  } else {
    req.session.loggedIn = true;
    return res.send('Now you are logged in');
  }
});
