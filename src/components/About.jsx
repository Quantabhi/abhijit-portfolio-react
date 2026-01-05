import React from "react";

function App() {
  return (
      <div id="About">
          <div  id="main-ab" className="min-h-screen px-16 py-24 grid grid-cols-3">
        <div className="section-bio">
          <h2 className=" text-sm tracking-widest mb-6">Bio</h2>
          <p className="text-base leading-relaxed">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Natus atque esse in officiis eveniet magni deleniti, id tempora distinctio repudiandae, sint quos nulla. Ex, corrupti omnis. Dolorem sunt aliquid veritatis.</p>
          <br>
          </br>
          <p className="mt-6">
            Lorem ipsum dolor sit amet.
        </p>

        </div>
        <div className="story">
            <h2 className="text-sm tracking-wides mb-6">Personal Story</h2>
          <p className="leading-relaxed">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Neque officiis magni impedit nostrum odit exercitationem doloremque soluta debitis tempora delectus voluptatum, quae laboriosam vel fugit rem nulla. Qui, ex sed!
          </p>
          <br>
          </br>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur excepturi possimus sed cumque adipisci ratione?
            </p>
        </div>
        <div className="section-connect ">
          <h2 className="text-sm tracking-wides mb-6"> Connect </h2>
          <p>For business inquiries, email me at
            <br>
          </br>
           <a href="mailto:xyz@gmail.com">xyz@gmail.com</a>
          </p>
        </div>
      </div>
      </div>
    )



}

export default App