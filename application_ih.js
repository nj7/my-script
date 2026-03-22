// this is ih application script to apply to 100 can be tweaked

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

for (let i = 0; i < 100; i++) {
  var name = "";
  var arr = document.getElementsByClassName("profile-info")[0].textContent.split("\n");
  for (let j =0 ; j < arr.length; j++ ){
    if (arr[j].trim().length === 0) {
      continue;
    }
    if (name.length === 0) {
      name = arr[j].trim();
    } else {
      name = name + "\t" + arr[j].trim();
    }
  }
  console.log("Applied to: " + name);
  document.getElementsByClassName("apply ng-scope")[0].click();
  await sleep(2500); 
}
