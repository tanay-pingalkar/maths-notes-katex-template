import "./style.css";
import Init from "./lib";

const { titl, stitl, chap, def, prop, b, cor, ex } = Init();
titl("Linear Algebra");
//
chap("Field");
def((tex) => {
  tex(
    String.raw`A triplet $(F,+,\cdot)$ where $F$ is a set, $+:F\times F \to F,$ $\cdot:F \times F \to F, $$\forall x,y \in F \ \ x+y:=+(x,y)$ and $xy := x\cdot y := \cdot(x,y)$ is a
    ${b("field")}
    if $\\
    $1. $\forall x,y,z \in F \ \ x+(y+z) = (x+y)+z$ and $x(yz)=(xy)z,$ $\\$
    2. $ \forall x,y \in F \ \  x+y = y+x$ and $xy=yx, \\$
    3. $\exists o,l \in F$ such that  $\forall x \in F \  \ x+o=x$,$xl=x$ and $x+l \neq x,$ $\\$
    4. $\forall x \in F  \ \ \exists x' \in F$ such that $\forall y \in F \ \  y +(x+x')= y , \\$
    5. $\forall x \in F \setminus \{0\} \ \ \exists x' \in F$ such that $\forall y \in F \ \ y(xx')=y$ and $\\$
    5. $\forall x,y,z \in F \ \ x(y+z)=xy+xz.$`,
  );
}, "field");

prop((tex, proof) => {
  tex(String.raw`If $x+y=x+z$ then $y=z.$`);
  // proof(
  //   String.raw`$By defnition 1.1, $\forall x \in F \exists x' \in F$ such that $\forall y \in F \ \ y = y+(x+x') = (y+x)+x' = $ $\exists x' \in F$ such that $y=y+(x+x') = (y+x)+x' = (z+x)$`
  // );
}, "cancellation law for addition");

prop((tex) => {
  tex(String.raw`If $xy=xz$ and $x \neq 0$ then $y=z.$`);
}, "cancellation law for multiplication");

cor((tex, proof) => {
  tex(
    String.raw`$\exists! o \in F$ such that  $\forall x \in F \  \ x+o=x$. From now on $0:=o$.`,
  );
  // proof(
  //   String.raw`By definition 1.1, we know that $\exists o,o' \in F$ such that $\forall x \in F \ \ x+o=x+o'=x$. By proposition 1.2, since $x+o=x+o'$, it follows that $o=o'$. $\blacksquare$`
  // );
}, "uniqueness of addive identity");

cor((tex, proof) => {
  tex(
    String.raw`$\exists!l \in F \setminus \{0\}$ such that $\forall x \in F \ \ xl = x$. From now on $1:=l$.`,
  );
  // proof(
  //   String.raw`By definition 1.1, we know that $\exists l,l' \in F \setminus \{0\}$ such that $\forall x \in F \ \ xl=xl'=x$. Since $l \in F$, we have $ll = ll'$. By proposition 1.3, since $ll=ll'$ and l \neq 0, it follows that $l=l'  \ \blacksquare$`
  // );
}, "uniqueness of multiplicative identity");

cor((tex, proof) => {
  tex(
    String.raw`$\forall x \in F \ \ \exists!x'$ such that $x+x'=0$. From now on $x':=-x$.`,
  );
}, "uniquesness of addive inverse");

cor((tex) => {
  tex(
    String.raw`$\forall x \in F \setminus \{0\} \ \ \exists! x' \in F$ such that $xx'=1$.`,
  );
}, "uniqueness of multiplicative inverse");

prop((tex) => {
  tex(String.raw`$\forall x \in F \ \ -(-x)=x, -x = (-1)x$ and $(-x)(-y)=xy$`);
}, "");

// def((tex) => {
//   tex(String.raw`$2:=1+1, 3:=2+1,...,8:=7+1$ and $9=8+1$.`);
// }, "");
def((tex) => {
  tex(
    String.raw`$\forall n \in \mathbb{N}_0$ and $\forall x \in F \ \ x^0:=1$ and $x^n := xx^{n-1}$ (The $0$ in the definition is a natural number and $-$ opearation is also the operation of natural numbers, even though this would be an abuse of notation, since it is unambiguous, it is neccesary for brevity)`,
  );
}, "Natural exponents");

prop((tex) => {
  tex(
    String.raw`$\forall x \in F$ and $\forall n,m \in \mathbb{N}_0 \ \ x^nx^m = x^{n+m}$ and $(x^n)^m = x^{nm}$.`,
  );
}, "");

ex((tex) => {
  tex(
    String.raw`$\mathbb{Q},\mathbb{R}$ and $\mathbb{C}$ together with  their normal $+,-$ operations are a field.`,
  );
}, "field");

def((tex) => {
  tex(
    String.raw`$(F',+_{F'},\cdot_{F'})$ is a subfield of $F$ if $F' \subseteq F, +_{F'}:F' \times F' \to F'$ and $\cdot_{F'}:F' \times F' \to F'$ is a field such that $\forall x,y \in F' \ \ +_{F'}(x,y)= +(x,y)$ and $\cdot_{F'}(x,y) = \cdot(x,y).$`,
  );
}, "subfield");

chap("Vector space");

def((tex) => {
  tex(
    String.raw`A quadruble $(V,F,+,\cdot)$ where $V$ is a set, $F$ is a field i.e a triplet $(F,+,\cdot)$ is a field (even though $+,-$ operations of field and that of vector space are different, for brevity, we will accept this abuse of notation and we will infer the meaning dependending on the context) $+:V \times V \to V$, $\cdot:F \times V \to V$, $\forall u,v \in V$ and $\forall \alpha \in F \ \ u+v := +(u,v)$ and $\alpha v := \alpha \cdot v := \cdot(\alpha,v)$ is a field if $\\$
    1. $\forall u,v,w \in V \  \ u+(v+w) = (u+v)+w ,\\$
    2. $\forall u,v \in V \ \ u + v = v+u, \\$
    3. $\exists o \in V$ and $\exists l \in F$ such that $\forall v \in V \ \ v+o = v$ and $lv = v, \\$
    4. $\forall v \in V \ \ \exists v' \in V$ such that $\forall u \in V \  \ u + (v+v') = u, \\$
    5. $\forall u,v \in V$ and $\forall \alpha,\beta \in F \ \ \alpha(u+v)=\alpha u + \alpha v, (\alpha+\beta)v = \alpha v + \beta v$ and $\alpha(\beta v) = (\alpha \beta)v$.`,
  );
}, "vector space");

prop((tex, proof) => {
  tex(String.raw`If $u+v=u+w$ then $v=w.$`);
  // proof(
  //   String.raw`$By defnition 1.1, $\forall x \in F \exists x' \in F$ such that $\forall y \in F \ \ y = y+(x+x') = (y+x)+x' = $ $\exists x' \in F$ such that $y=y+(x+x') = (y+x)+x' = (z+x)$`
  // );
}, "cancellation law for addition");

cor((tex, proof) => {
  tex(
    String.raw`$\exists! o \in V$ such that  $\forall v \in V \  \ v+o=v$. From now on $0:=o$.`,
  );
  // proof(
  //   String.raw`By definition 1.1, we know that $\exists o,o' \in F$ such that $\forall x \in F \ \ x+o=x+o'=x$. By proposition 1.2, since $x+o=x+o'$, it follows that $o=o'$. $\blacksquare$`
  // );
}, "uniqueness of addive identity");

prop((tex) => {
  tex(
    String.raw`$\forall v \in V \ \ 0v=0$ (Note. The $0$ on the left hand side is $0 \in F$ and $0$ on the right hand side is $0 \in V$, they are not neccesarily equal).`,
  );
}, "");

prop((tex) => {
  tex(String.raw`If $\alpha v = 0$ and $v \neq 0$ then $\alpha =0$. `);
}, "");

prop((tex) => {
  tex(String.raw`$\forall \alpha \in F \ \ \alpha 0 = 0$.`);
}, "");

ex((tex) => {
  tex(String.raw`$(\{0\},F,+,\cdot)$ is a vector space.`);
}, "");

def((tex) => {
  tex(String.raw`$F^n := \underbrace{F \times F \dots \times F}_{n \ \text{times}}$ where $F$ is a set and  $n \in \mathbb{N}$.`,);
}, "");

ex(
  (tex) => {
    tex(
      String.raw`$(F^n,F',+,\cdot)$ where $F' \subseteq F$  together with same $+$ and $\cdot$ of $F$ is a field, $+:F^n \times F^n \to F^n$, $\cdot :F' \times F^n \to F^n$  and $\forall u,v \in F^n$ and $\forall \alpha \in F'$ $\\$
      $1.u+v := +(u,v), \\$
      $2.\alpha v := \alpha \cdot v := \cdot(\alpha,v), \\$
    $3. \exists x_1,...,x_n,y_1,...,y_n \in F$ such that $u = (x_1,...,x_n)$ and $\\$ $v=(y_1,...,y_n), \\$
    $4. u+v = (x_1,...,x_n)+(y_1,...,y_n):=(x_1+y_1,...,x_n+y_n), \\$
    5. $\alpha u = \alpha (x_1,...,x_n) = (\alpha x_1,...,\alpha x_n)$ is a vector space. Thus $(\mathbb{Q}^n, \mathbb{Q}, +,\cdot), (\mathbb{R}^n, \mathbb{R}, +,\cdot), (\mathbb{R}^n,\mathbb{Q},+,\cdot), (\mathbb{C}^n, \mathbb{C}, +,\cdot),$$(\mathbb{C}^n, R, +,\cdot)$ and $(\mathbb{C}^n, Q, +,\cdot)$ defined in simlar way are vector space.`,
    );
  },
  String.raw`$F^n$`,
);

def((tex) => {
  tex(String.raw`Maps$(S, F^n):=\{f:S \to F^n\}$ where $S$ is a set.`);
}, "");

ex(
  (tex) => {
    tex(
      String.raw`$(\text{Maps}(S, F^n), F', +,\cdot)$ where $F'$ is a subfield of $F$, $\\ +:\text{Maps}(S, F^n) \times \text{Maps}(S, F^n) \to \text{Maps}(S, F^n)$ and $\\ \cdot : F' \times \text{Maps}(S, F^n) \to \text{Maps}(S, F^n)$ and $\forall f,g \in \text{Maps}(S, F^n)$ and $\forall \alpha \in F' \\$
        1. $f+g:=+(f,g), \\$
        2. $\alpha f := \alpha \cdot f := \cdot(\alpha,f), \\$
        3. $(f+g):S \to F^n$ and $(\alpha f):S \to F^n$ such that $\forall s \in S \\ \ \ \  \ (f+g)(s) := f(s)+g(s)$ and $(\alpha f)(s)= \alpha f(s) \\ $ is a vector space.`,
    );
  },
  String.raw`$\text{Maps}(S, F^n)$`,
);

ex(() => {}, "");
chap("Subspace");
def(() => {}, "subspace");
cor(() => {}, "intersection of subspaces is also a subspace");

chap("Span");
def((tex) => {
  tex(
    String.raw`$$\text{span}(v_1,...,v_n):= \cap_{S \in \mathscr{C}} S$$ where $\mathscr{C} := \{S \in \mathscr{P}(V): S$ is a subspace and $v_1,...,v_n \in S\}$. `,
  );
}, "span");

prop((tex) => {
  tex(
    String.raw`If $\exists i,j \in \mathbb{N}$ such that $v_i = v_j$ then $\text{span}(v_1,...,v_n) = \text{span}(v_1,...,v_{j-1},v_{j+1},...,v_n).$`,
  );
}, "");
chap("Linear dependence and linear indepedence");
chap("Basis");
chap("Dimension");
chap("Sum of subspaces");
chap("Direct sum");
chap("Linear map");
chap("Linear isomerism");
chap("Kernel, preimage and image of a linear map");

prop((tex, pf) => {
  tex(
    String.raw`Let $V$ and $W$ be vector spaces over a field $F$ and $T:V \to W$ be a linear map. Then there exists a subspace $U$ of $V$ such that $\text{ker } T \cap U = \{0\}$ and $\text{Image } T = V$.`,
  );
  pf(
    String.raw`Define $S:=\{\text{dim } S' \in \mathbb{N}_0: S'$ is a subpsace of  $V$ and $\text{Image } T = T[S]\}$. Since $S \subseteq \mathbb{N}_0$ and $S \neq \phi$ because $V \in S$, by the well ordering principle, $S$ has a least element say $s \in \mathbb{N}_0$. Therefore there exists a  subspace $U$ of $V$ such that $\text{dim } S = s$ and $T[U] = \text{Image } T$. Moreover if $\text{ker } T \cap U = \{0\}$ then our proof is complete. Suppose that was not the case, then there exists a $u \in \text{ker } \cap U$ such that $u \neq 0$ and $Tu = 0$.  Since $\text{Image } T=T[U]$, for all $u' \in U \ \  Tu' \in \text{Image } T$ and for all $w \in \text{Image } T$ there exists $u'' \in U$ such that $Tu'' = w$. Since the list $(u)$ is linearly independent, we can find $u_1,...,u_{s-1} \in V$ such that $(u,u_1,...,u_{s-1})$ is a basis of $U$. Therefore there exist $\alpha, \alpha_1,..., \alpha_{s-1} \in F$ such that $u'=\alpha u + \sum_{i=1}^{s-1} \alpha_i u_i$ and there exist $\alpha', \alpha_1',..., \alpha_{s-1}' \in F$ such that $u''=\alpha' u + \sum_{i=1}^{s-1} \alpha_i' u_i$. Thus we have $Tu' = T(\alpha u + \sum_{i=1}^{s-1} \alpha_i u_i) = \alpha Tu + T(\sum_{i=1}^{s-1} \alpha_i u_i)  = T(\sum_{i=1}^{s-1} \alpha_i u_i) \in \text{Image } T$, similarly $T(\sum_{i=1}^{s-1} \alpha_i u_i) = w$.This implies that $T[\text{span}(u_1,...,u_{s-1})] = \text{Image } T$, thus $\text{dim}(\text{span}(u_1,...,u_{s-1})) \in S$. Moreover $(u_1,...,u_{s-1})$ is linearly independent, hence $\text{dim } \text{span}(u_1,...,u_{s-1}) = s-1 < s$ contradicting the fact that $s$ is the least element in $S$.`,
  );
}, "");
chap("Vector space of linear maps");
chap("Cosets");
