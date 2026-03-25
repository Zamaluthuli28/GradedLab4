//Get the buttons and result list from the page
let compareButton = document.getElementById("compare-btn");
let clearButton = document.getElementById("clear-btn");
let resultList = document.getElementById("result");

//When the Compare button is clicked, run this function
compareButton.addEventListener("click", function () {
  resultList.innerHTML = "";
  resultList.className = "";

  let expectedText = document.getElementById("expected").value;
  let actualText = document.getElementById("actual").value;

  if (expectedText.trim() === "" && actualText.trim() === "") {
    let emptyMessage = document.createElement("li");
    emptyMessage.textContent =
      "Please enter text in both text areas before comparing.";
    resultList.appendChild(emptyMessage);
    return;
  }

  let expectedLines = expectedText.split("\n");
  let actualLines = actualText.split("\n");

  let differencesFound = false;

  //Find the longest text (so we check all lines)
  let longestLength = Math.max(expectedLines.length, actualLines.length);

  //Go through each line one by one
  for (let i = 0; i < longestLength; i++) {
    let expectedLine = expectedLines[i] !== undefined ? expectedLines[i] : "";
    let actualLine = actualLines[i] !== undefined ? actualLines[i] : "";

    if (expectedLine !== actualLine) {
      differencesFound = true;

      let listItem = document.createElement("li");

      listItem.textContent =
        "Line " + (i + 1) + ":\n  < " + expectedLine + "\n  > " + actualLine;
      resultList.appendChild(listItem);
    }
  }

  // Check if the number of lines is different
  if (expectedLines.length !== actualLines.length) {
    differencesFound = true;

    let lengthItem = document.createElement("li");
    lengthItem.textContent =
      "Lengths differ: < " + expectedLines.length + ", > " + actualLines.length;
    resultList.appendChild(lengthItem);
  }

  // Show the right message and color
  if (differencesFound) {
    let topMessage = document.createElement("li");
    topMessage.textContent = "Texts are different";
    resultList.insertBefore(topMessage, resultList.firstChild);

    resultList.className = "change";
  } else {
    let noChangeItem = document.createElement("li");
    noChangeItem.textContent = "No differences found";
    resultList.appendChild(noChangeItem);

    resultList.className = "nochange";
  }
});

//When the Clear button is clicked, reset everything
clearButton.addEventListener("click", function () {
  document.getElementById("expected").value = "";
  document.getElementById("actual").value = "";

  resultList.innerHTML = "";
  resultList.className = "";
});
