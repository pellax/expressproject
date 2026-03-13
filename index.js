import express from "express";
import logger from "morgan";
const app = express();
const port = 3000;

app.use(logger("dev"));

// Add middleware for every HTTP verb and route.
app.use((req, res, next) => {
  console.log("passing through the inline middleware");
  next(); // Call next() so Express will call the next middleware function in the chain.
});

app.use(function(err, req, res, next) {
  console.error(err.stack)
  next(err)
})

// Add middleware_fn for HTTP GET on the /user route. This middleware adds a boolean property, isAllowed, to the request object for use by subsequent middleware in the chain.
const middleware_fn = function (req, res, next) {
  console.log("passing through middleware_fn");
  req.isAllowed = true;
  next(); // Call next() so Express will call the next middleware function in the chain.
};
app.get("/user", middleware_fn, (req, res) => {
  if (req.isAllowed) {
    const user = {
      name: "walrus",
      description: "it is what it is",
    };
    res.json(user);
  } else {
    res.status(403).send("Access denied");
  }
});

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
