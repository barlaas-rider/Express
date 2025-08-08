const http = require('http');
const { URL } = require('url');

function miniExpress() {
  const routes = {
    get: [],
    post: [],
    patch: [],
    delete: []
  };

  const app = (req, res) => {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const method = req.method.toLowerCase();
    const pathname = parsedUrl.pathname;

    const routeList = routes[method];

    for (const route of routeList) {
      const match = matchPath(route.path, pathname);
      if (match) {
        req.params = match.params;

   
        if (['post', 'patch'].includes(method)) {
          let body = '';
          req.on('data', chunk => (body += chunk));
          req.on('end', () => {
            try {
              req.body = body ? JSON.parse(body) : {};
            } catch {
              req.body = {};
            }
            route.handler(req, res);
          });
        } else {
          route.handler(req, res);
        }
        return;
      }
    }

    
    res.statusCode = 404;
    res.end('Route Not Found');
  };

  
  ['get', 'post', 'patch', 'delete'].forEach(method => {
    app[method] = (path, handler) => {
      routes[method].push({ path, handler });
    };
  });

  app.listen = (port, callback) => {
    http.createServer(app).listen(port, callback);
  };

  return app;
}


function matchPath(routePath, requestPath) {
  const routeParts = routePath.split('/').filter(Boolean);
  const requestParts = requestPath.split('/').filter(Boolean);

  if (routeParts.length !== requestParts.length) return null;

  const params = {};
  for (let i = 0; i < routeParts.length; i++) {
    if (routeParts[i].startsWith(':')) {
      const key = routeParts[i].slice(1);
      params[key] = requestParts[i];
    } else if (routeParts[i] !== requestParts[i]) {
      return null;
    }
  }

  return { params };
}

module.exports = miniExpress;
