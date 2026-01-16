document.getElementById("btn").onclick = function quote() {
  result = document.getElementById("result");
  thoughts = [
    "Discipline fixes what motivation keeps breaking",

    "If you keep waiting to feel ready, you’ll stay stuck forever",

    "Talent is cute. Consistency actually pays the bills",

    "Nobody is coming to save you. That’s the point",

    "Comfort is expensive. It charges your future.",
  ];
  number = Math.floor(Math.random() * 5);
  thoughts.forEach((element, index) => {
    if (index === number) {
      result.textContent = element;
    }
  });
};
