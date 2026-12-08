window.onload = function (params) {
  var canvas = document.getElementById("canvas");
  var context = canvas.getContext("2d");
  var width = (canvas.width = window.innerWidth);
  var height = (canvas.height = window.innerHeight);

  var centerY = height / 2,
    centerX = width / 2,
    speed = 0.01,
    angle = 0,
    yRadius = (xRadius = 200),
    x,
    y;

  render();

  function render() {
    context.clearRect(0, 0, width, height);
    x = centerX + Math.cos(angle) * xRadius;
    y = centerY + Math.sin(angle) * yRadius;

    context.beginPath();

    context.arc(x, y, 10, 0, Math.PI * 2, false);
    context.fill();

    angle += speed;

    requestAnimationFrame(render);
  }
};
