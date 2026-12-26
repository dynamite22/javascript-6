# javascript-6
## what i learnt
javascript is created to make a webpage and uses experience on a webpage more interactive 
Document object model- DOM for short
Dom is something created by a browser when am HTML document load inside it, it is the heart of any kind of web page manipulation.
it also  describe how a document looks in a visual way too 
(document.)- it is used to access a load of different properties to load, some of the properties include

querySelector- finds one element. 

querySelectorAll- finds all that match.

textContent - changes text, also it forces everything in a code line to be visible even if some where set not to be visible in the html file

innertext - edit text, does not make everything visible if it is not in the html file

style - changes how something looks.

createElement - makes a new element 

append - puts the new element on the page.

forEach - runs the same code for each item in an array. can't be used on an html collection but can be used on node collection.

A function does nothing until it is called.

classList - adds, removes or toggles a class.

addEventListener - runs code when something happens, such as a click.

With one listener on a list, e.target tells me which item was clicked.

dom sees html as the root node,


## What I built

Top Picks: A page listing my top foods from an array of objects. Foods rated 9 or more are highlighted, hovering shows the rating, and the console counts the favourites.

Live List: A copy of Top Picks that is interactive. I can add a random food, click a food to remove it, see how many picks there are, show only favourites and open an "About my list" popup.

## where i found help
explanation on dom and different properties - https://youtu.be/wKBu_dEaF9E?si=lP5zYw8zGLf0d2sp

explanation on functions - https://youtu.be/xUI5Tsl2JpY?si=3UUreufYdhjBB05F, https://www.w3schools.com/js/js_function_call.asp

explanation on how to build a pop up - https://youtu.be/r_PL0K2fGkY?si=NC28PekO9AtzKRsR

for the event listerners - https://youtu.be/i_8NQuEAOmg?si=5MlEQH4YHTgC6yWE, https://www.w3schools.com/js/js_htmldom_eventlistener.asp

## what was the hardest part 
In Top Picks, my list did not show. didnt know i had to call the function seperately, had to rewatch videos on function and look for notes.

In Live List, the first hard part was adding the button. I had to learn that the button goes in the HTML, and JavaScript finds it using its class.

Understanding addEventListener was also hard. The code inside it does not run when the page loads. It waits and runs each time I click. Had to watch videos and look for notes, still confusing though but i have an idea of how it works

Picking a random food was confusing. Math.random and Math.floor work together to choose a position in the morePicks array.
had to look for notes on them to get how to use them

