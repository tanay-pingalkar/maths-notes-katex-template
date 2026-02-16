import "./style.css";
import Init from "./lib";

const { titl, stitl, chap, def, prop, b, cor, ex, lem, th } = Init();
// titl("Real Analysis");
// chap("Natural numbers");
// chap("Intergers");
// chap("Rational numbers");
// chap("Fields");
// chap("Ordered field");
// chap("Caushy sequence");
// chap("Real numbers");
chap("Infinite sets");
def((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set. Then $X$ is an infinite set iff if there exists a $Y \subsetneq X$  and a function $f:Y \to X$ such that $f$ is bijective.`
  );
}, "infinite set");
prop((tex) => {
  tex(String.raw`$\mathbb{N}$ is an infinite set.`);
}, "");
lem((tex) => {
  tex(
    String.raw`Let $X \subseteq Y$. If $X$ is an infinite set then $Y$ is also an infinite set.`
  );
}, "");
cor((tex) => {
  tex(
    String.raw`$\mathbb{N}_0,\mathbb{Z},\mathbb{Q} ,\mathbb{R}$ and $\mathbb{C}$ are infinite sets. `
  );
}, "");
th((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set. Then $X$ is an infinite set iff if there exists a function $f:\mathbb{N} \to X$ such that $f$ is injective.`
  );
}, "");
prop((tex) => {
  tex(
    String.raw`Define $\mathscr{E}:=\{2n:n \in \mathbb{N}\}$ and $\mathscr{O}:=\{2n+1:n \in \mathbb{N}\}$.  Then $\mathscr{E}$ and $\mathscr{O}$ are infinite sets.`
  );
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set and let $a \in X$. Then $X$ is an infinite set iff if there exists a function $f:\mathbb{N} \to X$ such that $f$ is injective and moreover, $f(1) = a$.`
  );
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set and $a \in X$. If $X$ is an infinite set then $X\setminus \{a\}$ is also an infinite set. `
  );
}, "");

cor((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set and $a_1,...,a_n \in X$.  If $X$ is an infinite set then $X\setminus \{a_1,...,a_n\}$ is also an infinite set. `
  );
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X_1$ and $X_2$ be  infinite sets. Then $X_1 \cup X_2$ is also an infinite sets.`
  );
}, "");
cor((tex) => {
  tex(
    String.raw`Let $X_1,...,X_n$ be infinite sets. Then $\bigcup_{i=1}^{n}X_i$ is also an infinite sets.`
  );
}, "");
chap("Finite sets");
def((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set. Then $X$ is a finite set iff it is not an infinite set.`
  );
}, "finite set");
th((tex) => {
  tex(
    String.raw`$X$ is a finite set iff there exists a $n \in \mathbb{N}$ such that there exists a surjective function $f:\{1,...,n\} \to X$.`
  );
}, "");
cor((tex) => {
  tex(String.raw`For all $n \in \mathbb{N}, \{1,..,n\}$ is a finite set.`);
}, "");
prop((tex) => {
  tex(
    String.raw`Let $X_1$ and $X_2$ be  finite sets. Then $X_1 \cup X_2$ is also a finite set.`
  );
}, "");
cor((tex) => {
  tex(
    String.raw`Let $X_1,...,X_n$ be finite sets. Then $\bigcup_{i=1}^{n}X_i$ is also a finite set.`
  );
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X,Y$ be a non-empty set and let $f:X \to Y$ be a function. If for all $y \in Y$, $f^{-1}[\{y\}]$ is finite then $X$ is an infinite set. `
  );
}, "");
chap("Countable sets");
def((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set. Then $X$ is a countably infinite set iff there exists a function $f:\mathbb{N} \to X$ such that $f$ is bijective.`
  );
}, "");
def((tex) => {
  tex(
    String.raw`Let $X$ be a non-empty set. Then $X$ is a countable set iff $X$ is a finite set or $X$ is a countably infinite set.`
  );
}, "");

prop((tex) => {
  tex(String.raw`$\mathbb{N}$ is a countable set.`);
}, "");
prop((tex) => {
  tex(String.raw`$\mathbb{N}_0$ is a countable set.`);
}, "");
lem((tex) => {
  tex(String.raw`$\mathbb{N} \times \mathbb{N}$ is a countable  set.`);
}, "");
cor((tex) => {
  tex(
    String.raw`For all $j \in \mathbb{N}$, $\mathbb{N}^j$ is a countably infinite set.`
  );
}, "");
th((tex) => {
  tex(
    String.raw`$X$ is a countable set iff there exists a function $f:\mathbb{N} \to X$ such that $f$ is surjective or $X$ is a finite set.`
  );
}, "");
cor((tex) => {
  tex(
    String.raw` $X$ is a countable set iff there exists a countable set $Y$ and a function $\\$ $f:Y \to X$ such that $f$ is surjective.`
  );
}, "");

cor((tex) => {
  tex(
    String.raw`If $Y$ is a countable set and $X\subseteq Y$ is an infinite set then $X$ is also a countable set.`
  );
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X_1,X_2$ be countable sets. Then $X_1 \cup X_2$ is also a countable set.`
  );
}, "");

lem((tex) => {
  tex(String.raw` If $X,Y$ are countable sets then $X \times Y$ is also a countable set.
`);
}, "");

prop((tex) => {
  tex(
    String.raw`Let $X_1,X_2,...$ be countable sets. Then $\bigcup_{i=1}^{\infty}X_i$ is also a countable set.`
  );
}, "");

prop((tex) => {
  tex(String.raw`$\mathbb{Z}$ is a countable set.`);
}, "");
lem((tex) => {
  tex(
    String.raw`$\mathbb{Z} \times (\mathbb{Z}\setminus\{0\})$ is a countable set.`
  );
}, "");
prop((tex) => {
  tex(String.raw`$\mathbb{Q}$ is a countable set.`);
}, "");
