 var numText = "";
function forLoop()
{
    // for (initial condition; continue until; what to do each time)\
    var i;
    for (i = 1;i < 17; i++)
    {
        numText += i;  // numText = numText + i (1 the first, 2 the 2nd)
    }
    document.getElementById("outputLoop").innerHTML = "the updated string is " + numText;

}
function whileLoop()
{
  
var text2 = "";
    var i = 1;
    // while (condition- must be boolean 
    while ( i < 5)
    {
        alert("inside while");
        text2 +=i;
        i++;  //same as i +=1 or i = i + 1
    }
    document.getElementById("outputLoop").innerHTML = "the while loop string is " + text2;
}

function doLoop()
{
    var text3 = "";
    var i = 8;

    do
    {
        text3 += i;
        i++;
    }  while (i < 7);
    document.getElementById("outputLoop").innerHTML = "do loop output " + text3;
}