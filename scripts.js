let turn = "X";

$(".slot").click(function () {
  if ($(this).text() !== "") {
    return;
  }

  if (turn === "X") {
    $(this).text("X");
    turn = "O";
  } else {
    $(this).text("O");
    turn = "X";
  }
});
