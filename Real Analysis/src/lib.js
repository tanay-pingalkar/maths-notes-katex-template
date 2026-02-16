import renderMathInElement from "katex/dist/contrib/auto-render.mjs";

export default () => {
  document.body.className = "bg-emerald-950 flex justify-center font-sans";
  const Doc = document.createElement("div");
  Doc.className = "w-3/7";
  document.body.appendChild(Doc);
  document.addEventListener("DOMContentLoaded", function () {
    renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
      throwOnError: false,
    });
  });
  let branch1 = 0;
  let branch2 = 0;
  return {
    titl: (title) => {
      const Title = document.createElement("h1");

      Title.className =
        "flex mt-6   justify-center font-bold text-5xl text-amber-200";
      Title.innerText = title;
      Doc.appendChild(Title);
    },
    stitl: (title) => {
      const Title = document.createElement("h1");
      Title.className = "flex mb-6 justify-center text-xl text-amber-400";
      Title.innerText = title;
      Doc.appendChild(Title);
    },

    chap: (name) => {
      branch2 = 0;
      branch1++;
      let Chap = document.createElement("h2");
      Chap.className = "text-2xl text-amber-600 mt-5 font-bold";
      Chap.innerText = branch1 + ". " + name;
      Doc.appendChild(Chap);
    },
    def: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;

      let Def = document.createElement("div");
      Def.className = "border-emerald-800 border-2  rounded-3xl mb-4 mt-1";
      Def.innerHTML = `<div class="bg-emerald-800 rounded-t-2xl p-1 pl-3 pr-3 flex text-white"><h3 class="font-semibold  mr-2"> ${id} Definition </h3> <span class="italic">${name}</span></div>`;
      let Code = document.createElement("div");
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code((tex) => {
        Code.innerHTML = tex;
      });
      Def.appendChild(Code);
      Doc.appendChild(Def);
    },
    prop: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;
      let Span = document.createElement("div");
      Span.className = "mb-4 mt-1";

      let Prop = document.createElement("div");
      Prop.className = "border-red-800 border-2 rounded-3xl ";
      Prop.innerHTML = `<div class="bg-red-800 rounded-t-2xl p-1 pl-3 pr-3  flex text-white"><h3 class="font-semibold  mr-2">${id} Proposition </h3> <span class="italic">${name}<span></div>`;
      let Code = document.createElement("div");
      let Proof = document.createElement("div");
      Proof.className = "text-white";
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code(
        (tex) => {
          Code.innerHTML = tex;
        },
        (tex) => {
          Proof.innerHTML = `<span class="italic">Proof.</span> ` + tex;
        }
      );
      Prop.appendChild(Code);
      Span.appendChild(Prop);
      Span.appendChild(Proof);
      Doc.appendChild(Span);
    },
    b: (text) => {
      return `<span class="font-bold text-amber-300">${text}</span>`;
    },
    cor: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;
      let Span = document.createElement("div");
      Span.className = "mb-4 mt-1";
      let Prop = document.createElement("div");
      Prop.className = "border-yellow-700 border-2 rounded-3xl ";
      Prop.innerHTML = `<div class="bg-yellow-700 rounded-t-2xl p-1 pl-3 pr-3 flex text-white"><h3 class="text-blue-200 font-semibold  mr-2">${id} Corollary </h3><span class="italic">${name}<span></div>`;
      let Code = document.createElement("div");
      let Proof = document.createElement("div");
      Proof.className = "text-white";
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code(
        (tex) => {
          Code.innerHTML = tex;
        },
        (tex) => {
          Proof.innerHTML = `<span class="italic">Proof.</span> ` + tex;
        }
      );
      Prop.appendChild(Code);
      Span.appendChild(Prop);
      Span.appendChild(Proof);
      Doc.appendChild(Span);
    },
    lem: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;
      let Span = document.createElement("div");
      Span.className = "mb-4 mt-1";
      let Prop = document.createElement("div");
      Prop.className = "border-purple-700 border-2 rounded-3xl ";
      Prop.innerHTML = `<div class="bg-purple-700 rounded-t-2xl p-1 pl-3 pr-3 flex text-white"><h3 class="text-blue-200 font-semibold  mr-2">${id} Lemma</h3><span class="italic">${name}<span></div>`;
      let Code = document.createElement("div");
      let Proof = document.createElement("div");
      Proof.className = "text-white";
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code(
        (tex) => {
          Code.innerHTML = tex;
        },
        (tex) => {
          Proof.innerHTML = `<span class="italic">Proof.</span> ` + tex;
        }
      );
      Prop.appendChild(Code);
      Span.appendChild(Prop);
      Span.appendChild(Proof);
      Doc.appendChild(Span);
    },
    th: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;
      let Span = document.createElement("div");
      Span.className = "mb-4 mt-1";
      let Prop = document.createElement("div");
      Prop.className = "border-teal-700 border-2 rounded-3xl ";
      Prop.innerHTML = `<div class="bg-teal-700 rounded-t-2xl p-1 pl-3 pr-3 flex text-white"><h3 class="text-blue-200 font-semibold  mr-2">${id} Theorem</h3><span class="italic">${name}<span></div>`;
      let Code = document.createElement("div");
      let Proof = document.createElement("div");
      Proof.className = "text-white";
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code(
        (tex) => {
          Code.innerHTML = tex;
        },
        (tex) => {
          Proof.innerHTML = `<span class="italic">Proof.</span> ` + tex;
        }
      );
      Prop.appendChild(Code);
      Span.appendChild(Prop);
      Span.appendChild(Proof);
      Doc.appendChild(Span);
    },
    ex: (code, name) => {
      branch2++;
      let id = `${branch1}.${branch2}`;
      let Span = document.createElement("div");
      Span.className = "mb-4 mt-1";
      let Prop = document.createElement("div");
      Prop.className = "border-blue-700 border-2 rounded-3xl ";
      Prop.innerHTML = `<div class="bg-blue-700 rounded-t-2xl p-1 pl-3 pr-3 flex text-white"><h3 class="text-blue-200 font-semibold  mr-2">${id} Example </h3><span class="italic">${name}<span></div>`;
      let Code = document.createElement("div");
      let Proof = document.createElement("div");
      Proof.className = "text-white";
      Code.className = "pr-3 pl-3 pt-1 pb-2 text-white";

      code(
        (tex) => {
          Code.innerHTML = tex;
        },
        (tex) => {
          Proof.innerHTML = `<span class="italic">Proof.</span> ` + tex;
        }
      );
      Prop.appendChild(Code);
      Span.appendChild(Prop);
      Span.appendChild(Proof);
      Doc.appendChild(Span);
    },
  };
};
