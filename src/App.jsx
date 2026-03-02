// src/App.js
import React from "react";
import Card from "./Card";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        My Card Component
      </h1>
      <div className="flex flex-wrap gap-6 justify-center grid grid-cols-3 sm:grid-cols-2 md:grid-cols-3">
        <Card
          image="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fosn-artwork.anghcdn.co%2Flandscape_tt_SR184%2F184_LTT085451294.jpg&f=1&nofb=1&ipt=99280768b228cc687c6cd6de923e18a198c03c9c518e6170673f1dbcf16fb13a"
          className="w-full h-48 object-cover gap-6"
          title="John Snow"
          description="The king of the North"
        />
        <Card
          image="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.hdqwalls.com%2Fwallpapers%2Fthe-simpsons-tv-series-4k-v6.jpg&f=1&nofb=1&ipt=c0a64fee298a5c230d1218d19262bd685214377f65729da1e408f8aac302d39f"
          className="w-full h-48 object-cover gap-6"
          title="The Simpsons"
          description="An american animated sitcom created by Matt Groening for the Fox Broadcasting Company. The series is a satirical depiction of working-class life, epitomized by the Simpson family, which consists of Homer, Marge, Bart, Lisa, and Maggie."
        />
        <Card
          image="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Fhd%2Ftom-and-jerry-pictures-2qo6el27bq295eqy.jpg&f=1&nofb=1&ipt=c62d7964d6219993962d86181016713dcc1f09031a0a790fc4d1c4c110cca8b2"
          className="w-full h-48 object-cover ml-6"
          title="Tom and Jerry"
          description="An American animated series of comedy short films created in 1940 by William Hanna and Joseph Barbera. The series centers on a rivalry between its two main characters, Tom, a cat, and Jerry, a mouse, and many recurring characters, including Spike the bulldog and his son Tyke, Mammy Two Shoes, and Butch the alley cat."
        />
      </div>
    </div>
  );
}

export default App;
