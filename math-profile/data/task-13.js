/* Профильная математика: задание 13 (уравнения с отбором корней). */
window.TASKS = window.TASKS || [];

/* ================= ЗАДАНИЕ 13 ================= */
TASKS.push({
  n: 13, part: 2, points: 2,
  title: 'Уравнения с отбором корней',
  topic: 'Все виды: тригонометрические, показательные, логарифмические, с ОДЗ; отбор корней',
  theory: String.raw`
<p class="lead">Два пункта: а) решить уравнение; б) найти корни на заданном отрезке. 2 балла — обоснованно получены верные ответы в обоих пунктах; 1 балл — верно решён пункт «а» либо в решении обоих пунктов есть только вычислительная ошибка при верной последовательности шагов.</p>

<h3>Общий алгоритм</h3>
<ol>
  <li><b>ОДЗ</b>: знаменатели \(\ne0\), под корнем \(\ge0\), аргумент логарифма \(\gt0\), \(\operatorname{tg}x\) определён при \(\cos x\ne0\).</li>
  <li><b>Привести к одной функции и одному аргументу</b> с помощью формул (двойной угол, приведение, основное тождество).</li>
  <li><b>Выбрать метод</b>: замена → квадратное уравнение; разложение на множители; деление на \(\cos^2x\) (однородное).</li>
  <li><b>Решить простейшие уравнения</b> и записать серии с \(k\in\mathbb Z\).</li>
  <li><b>Проверить ОДЗ</b> и выбросить лишние серии/корни.</li>
  <li><b>Отбор</b> на отрезке — окружностью, двойным неравенством или перебором. В ответе пункта «б» — конкретные числа.</li>
</ol>

<h3>Виды уравнений и методы</h3>
<div class="table-wrap"><table>
<thead><tr><th>Вид</th><th>Как решать</th></tr></thead>
<tbody>
<tr><td>Квадратное относительно \(\sin x\) или \(\cos x\)</td><td>\(\sin^2x=1-\cos^2x\), \(\cos2x=1-2\sin^2x\) → замена \(t\), \(|t|\le1\)</td></tr>
<tr><td>Однородное \(a\sin^2x+b\sin x\cos x+c\cos^2x=0\)</td><td>Показать, что \(\cos x\ne0\), разделить на \(\cos^2x\) → квадратное относительно \(\operatorname{tg}x\)</td></tr>
<tr><td>Есть общий множитель (\(\sin2x=2\sin x\cos x\) и т.п.)</td><td>Перенести всё в одну часть и вынести множитель. <b>Не делить</b> на выражение с переменной!</td></tr>
<tr><td>Суммы \(\sin\alpha\pm\sin\beta\), \(\cos\alpha\pm\cos\beta\)</td><td>Формулы суммы в произведение → разложение на множители</td></tr>
<tr><td>Аргументы вида \(\frac\pi2\pm x\), \(\pi\pm x\)</td><td>Формулы приведения</td></tr>
<tr><td>\(\operatorname{tg}x\) и \(\frac1{\cos^2x}\)</td><td>\(\frac{1}{\cos^2x}=1+\operatorname{tg}^2x\) → квадратное относительно \(\operatorname{tg}x\)</td></tr>
<tr><td>Дробь \(\frac AB=0\)</td><td>\(A=0\) и \(B\ne0\): решить \(A=0\), выкинуть корни, где \(B=0\)</td></tr>
<tr><td>Корень \(\sqrt{B}\cdot A=0\)</td><td>\(B=0\), либо \(A=0\) при \(B\ge0\)</td></tr>
<tr><td>Показательное \(a^{2x},a^x\) или \(a^{f(\sin x)}\)</td><td>Замена \(t=a^{x}\gt0\); корни \(t\le0\) отбросить</td></tr>
<tr><td>Логарифмическое</td><td>По определению \(\log_af=b\iff f=a^b\); замена \(t=\log_a(\dots)\); проверка ОДЗ</td></tr>
</tbody></table></div>

<h3>Формулы</h3>
<div class="fgrid">
  <div><b>Двойной угол</b>\(\sin2x=2\sin x\cos x\)<br>\(\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1\)</div>
  <div><b>Понижение степени</b>\(\sin^2x=\frac{1-\cos2x}{2},\ \cos^2x=\frac{1+\cos2x}{2}\)</div>
  <div><b>Сумма синусов</b>\(\sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2\)</div>
  <div><b>Сумма косинусов</b>\(\cos a+\cos b=2\cos\frac{a+b}2\cos\frac{a-b}2\)</div>
  <div><b>Разность косинусов</b>\(\cos a-\cos b=-2\sin\frac{a+b}2\sin\frac{a-b}2\)</div>
  <div><b>Приведение</b>\(\cos\left(\frac\pi2-x\right)=\sin x,\ \sin\left(\frac\pi2+x\right)=\cos x\)</div>
  <div><b>Тангенс</b>\(1+\operatorname{tg}^2x=\frac1{\cos^2x}\)</div>
  <div><b>Частные случаи</b>\(\sin x=0\Rightarrow x=\pi k\); \(\cos x=0\Rightarrow x=\frac\pi2+\pi k\); \(\cos x=1\Rightarrow x=2\pi k\)</div>
</div>

<h3>Отбор корней (пункт «б»)</h3>
<ul>
  <li><b>Единичная окружность.</b> Отмечаем дугу, соответствующую отрезку (начало и конец), и точки серий. Наглядно, но нужно аккуратно подписать концы дуги.</li>
  <li><b>Двойное неравенство.</b> Для серии \(x=\alpha+2\pi k\): \(a\le\alpha+2\pi k\le b\), находим целые \(k\). Самый надёжный и проверяемый способ.</li>
  <li><b>Перебор.</b> Подставляем \(k=\ldots,-1,0,1,\ldots\), пока значения не выйдут за отрезок. Перевести концы в «доли \(\pi\)» (\(-\frac{5\pi}2=-2{,}5\pi\)) — так легче сравнивать.</li>
  <li><b>Корни с логарифмами и арктангенсами</b>: сравнивать через оценки (\(0\lt\operatorname{arctg}\frac12\lt\frac\pi4\), \(\log_25\lt\log_27\lt\log_211\)).</li>
</ul>
<div class="warn">Делить на \(\cos x\) или \(\sin x\) без проверки, что они не равны нулю (теряются корни); забывать ОДЗ (появляются посторонние корни); не включать концы отрезка, когда корень на них попадает.</div>`,
  prototypes: [
    {
      title: 'Квадратное относительно cos x',
      problem: String.raw`<p>а) Решите уравнение \(2\sin^2x+3\cos x-3=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[2\pi;\,\frac{7\pi}{2}\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> \(2(1-\cos^2x)+3\cos x-3=0\iff2\cos^2x-3\cos x+1=0\).</p><p>Замена \(t=\cos x\): \(2t^2-3t+1=0\), \(t=1\) или \(t=\frac12\).</p>
<p>\(\cos x=1\Rightarrow x=2\pi k\); \(\cos x=\frac12\Rightarrow x=\pm\frac\pi3+2\pi k,\ k\in\mathbb Z\).</p>
<p><b>б)</b> Отрезок \([2\pi;\,3{,}5\pi]\).</p>
<ul><li>\(x=2\pi k\): подходит \(2\pi\) (\(4\pi\gt3{,}5\pi\)).</li>
<li>\(x=\frac\pi3+2\pi k\): \(\frac{7\pi}3\approx2{,}33\pi\) — подходит.</li>
<li>\(x=-\frac\pi3+2\pi k\): \(\frac{5\pi}{3}\lt2\pi\), \(\frac{11\pi}3\approx3{,}67\pi\gt3{,}5\pi\) — нет.</li></ul>`,
      answer: String.raw`а) \(2\pi k;\ \pm\frac\pi3+2\pi k,\ k\in\mathbb Z\); б) \(2\pi;\ \frac{7\pi}{3}\)`
    },
    {
      title: 'Разложение на множители (двойной угол)',
      problem: String.raw`<p>а) Решите уравнение \(\sin2x=\sqrt3\cos x\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-4\pi;\,-\frac{5\pi}{2}\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> \(2\sin x\cos x-\sqrt3\cos x=0\iff\cos x\,(2\sin x-\sqrt3)=0\).</p>
<div class="warn">Делить на \(\cos x\) нельзя — потеряется серия \(\cos x=0\).</div>
<p>\(\cos x=0\Rightarrow x=\frac\pi2+\pi k\); \(\sin x=\frac{\sqrt3}2\Rightarrow x=\frac\pi3+2\pi k\) или \(x=\frac{2\pi}3+2\pi k\).</p>
<p><b>б)</b> Отрезок \([-4\pi;-2{,}5\pi]\). Двойным неравенством:</p>
<ul><li>\(-4\pi\le\frac\pi2+\pi k\le-\frac{5\pi}2\iff-4{,}5\le k\le-3\): \(k=-4,-3\) → \(-\frac{7\pi}2,\ -\frac{5\pi}2\).</li>
<li>\(-4\pi\le\frac\pi3+2\pi k\le-\frac{5\pi}2\iff-\frac{13}6\le k\le-\frac{17}{12}\): \(k=-2\) → \(-\frac{11\pi}3\).</li>
<li>\(-4\pi\le\frac{2\pi}3+2\pi k\le-\frac{5\pi}2\iff-\frac73\le k\le-\frac{19}{12}\): \(k=-2\) → \(-\frac{10\pi}3\).</li></ul>`,
      answer: String.raw`а) \(\frac\pi2+\pi k;\ \frac\pi3+2\pi k;\ \frac{2\pi}3+2\pi k\); б) \(-\frac{11\pi}3;\ -\frac{7\pi}2;\ -\frac{10\pi}3;\ -\frac{5\pi}2\)`
    },
    {
      title: 'Формулы приведения',
      problem: String.raw`<p>а) Решите уравнение \(\cos2x=1-\cos\left(\frac\pi2-x\right)\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-\frac{5\pi}{2};\,-\pi\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> \(\cos\left(\frac\pi2-x\right)=\sin x\), \(\cos2x=1-2\sin^2x\):</p>
\[1-2\sin^2x=1-\sin x\iff\sin x\,(2\sin x-1)=0.\]
<p>\(\sin x=0\Rightarrow x=\pi k\); \(\sin x=\frac12\Rightarrow x=\frac\pi6+2\pi k\) или \(x=\frac{5\pi}6+2\pi k\).</p>
<p><b>б)</b> Отрезок \([-2{,}5\pi;\,-\pi]\): из \(\pi k\) — \(-2\pi,\ -\pi\); из \(\frac\pi6+2\pi k\) — \(-\frac{11\pi}6\); из \(\frac{5\pi}6+2\pi k\) — \(-\frac{7\pi}6\) (а \(-\frac{19\pi}6\lt-2{,}5\pi\)).</p>`,
      answer: String.raw`а) \(\pi k;\ \frac\pi6+2\pi k;\ \frac{5\pi}6+2\pi k\); б) \(-2\pi;\ -\frac{11\pi}6;\ -\frac{7\pi}6;\ -\pi\)`
    },
    {
      title: 'Сумма синусов → произведение',
      problem: String.raw`<p>а) Решите уравнение \(\sin5x+\sin x=\sin3x\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[\frac{\pi}{2};\,\pi\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> \(\sin5x+\sin x=2\sin3x\cos2x\), поэтому</p>
\[2\sin3x\cos2x-\sin3x=0\iff\sin3x\,(2\cos2x-1)=0.\]
<p>\(\sin3x=0\Rightarrow x=\frac{\pi k}{3}\); \(\cos2x=\frac12\Rightarrow2x=\pm\frac\pi3+2\pi k\Rightarrow x=\pm\frac\pi6+\pi k\).</p>
<p><b>б)</b> \(\frac\pi2\le\frac{\pi k}3\le\pi\iff1{,}5\le k\le3\): \(\frac{2\pi}3,\ \pi\). Серия \(\frac\pi6+\pi k\): \(\frac{7\pi}6\gt\pi\) — нет. Серия \(-\frac\pi6+\pi k\): \(\frac{5\pi}6\) — да.</p>`,
      answer: String.raw`а) \(\frac{\pi k}3;\ \pm\frac\pi6+\pi k\); б) \(\frac{2\pi}3;\ \frac{5\pi}6;\ \pi\)`
    },
    {
      title: 'Однородное уравнение',
      problem: String.raw`<p>а) Решите уравнение \(2\sin^2x-3\sin x\cos x+\cos^2x=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[\pi;\,\frac{5\pi}{2}\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> Если \(\cos x=0\), то \(\sin^2x=1\) и уравнение даёт \(2=0\) — неверно. Значит \(\cos x\ne0\), делим на \(\cos^2x\):</p>
\[2\operatorname{tg}^2x-3\operatorname{tg}x+1=0\Rightarrow\operatorname{tg}x=1\ \text{или}\ \operatorname{tg}x=\tfrac12.\]
<p>\(x=\frac\pi4+\pi k\) или \(x=\operatorname{arctg}\frac12+\pi k\).</p>
<p><b>б)</b> \(0\lt\operatorname{arctg}\frac12\lt\frac\pi4\). На \([\pi;\,2{,}5\pi]\): \(\frac{5\pi}4,\ \frac{9\pi}4\) и \(\pi+\operatorname{arctg}\frac12,\ 2\pi+\operatorname{arctg}\frac12\).</p>`,
      answer: String.raw`а) \(\frac\pi4+\pi k;\ \operatorname{arctg}\frac12+\pi k\); б) \(\pi+\operatorname{arctg}\frac12;\ \frac{5\pi}4;\ 2\pi+\operatorname{arctg}\frac12;\ \frac{9\pi}4\)`
    },
    {
      title: 'Тангенс и 1/cos²x (отбор с арктангенсом)',
      problem: String.raw`<p>а) Решите уравнение \(\dfrac{1}{\cos^2x}+3\operatorname{tg}x-5=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-\pi;\,\frac{\pi}{2}\right)\).</p>`,
      solution: String.raw`<p><b>а)</b> ОДЗ: \(\cos x\ne0\). \(\frac1{\cos^2x}=1+\operatorname{tg}^2x\):</p>
\[\operatorname{tg}^2x+3\operatorname{tg}x-4=0\Rightarrow\operatorname{tg}x=1\ \text{или}\ \operatorname{tg}x=-4.\]
<p>\(x=\frac\pi4+\pi k\) или \(x=-\operatorname{arctg}4+\pi k\) (на этих сериях \(\cos x\ne0\)).</p>
<p><b>б)</b> Учтём, что \(\frac\pi4\lt\operatorname{arctg}4\lt\frac\pi2\).</p>
<ul><li>\(\frac\pi4+\pi k\): \(-\frac{3\pi}4\) и \(\frac\pi4\).</li>
<li>\(-\operatorname{arctg}4+\pi k\): при \(k=0\) — \(-\operatorname{arctg}4\in\left(-\frac\pi2;-\frac\pi4\right)\) подходит; при \(k=1\) — \(\pi-\operatorname{arctg}4\gt\frac\pi2\), не подходит; при \(k=-1\) — меньше \(-\pi\).</li></ul>`,
      answer: String.raw`а) \(\frac\pi4+\pi k;\ -\operatorname{arctg}4+\pi k\); б) \(-\frac{3\pi}4;\ -\operatorname{arctg}4;\ \frac\pi4\)`
    },
    {
      title: 'Дробное уравнение (ОДЗ)',
      problem: String.raw`<p>а) Решите уравнение \(\dfrac{2\sin^2x-\sin x}{2\cos x-\sqrt3}=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-\frac{3\pi}{2};\,0\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> Числитель: \(\sin x(2\sin x-1)=0\); знаменатель: \(\cos x\ne\frac{\sqrt3}2\).</p>
<ul><li>\(\sin x=0\Rightarrow x=\pi k\), здесь \(\cos x=\pm1\) — подходит.</li>
<li>\(\sin x=\frac12\Rightarrow x=\frac\pi6+2\pi k\) (там \(\cos x=\frac{\sqrt3}2\) — <b>исключаем</b>) или \(x=\frac{5\pi}6+2\pi k\) (там \(\cos x=-\frac{\sqrt3}2\) — подходит).</li></ul>
<p><b>б)</b> На \([-1{,}5\pi;0]\): из \(\pi k\) — \(-\pi\) и \(0\); из \(\frac{5\pi}6+2\pi k\) — \(\frac{5\pi}6-2\pi=-\frac{7\pi}6\).</p>`,
      answer: String.raw`а) \(\pi k;\ \frac{5\pi}6+2\pi k,\ k\in\mathbb Z\); б) \(-\frac{7\pi}6;\ -\pi;\ 0\)`
    },
    {
      title: 'Уравнение с корнем (ОДЗ)',
      problem: String.raw`<p>а) Решите уравнение \((2\cos x-1)\sqrt{-\sin x}=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[\pi;\,\frac{5\pi}{2}\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> ОДЗ: \(-\sin x\ge0\iff\sin x\le0\). Произведение равно нулю, если:</p>
<ul><li>\(\sqrt{-\sin x}=0\iff\sin x=0\Rightarrow x=\pi k\);</li>
<li>\(\cos x=\frac12\) <b>и</b> \(\sin x\le0\): из \(x=\pm\frac\pi3+2\pi k\) подходит только \(x=-\frac\pi3+2\pi k\) (на \(\frac\pi3+2\pi k\) синус положителен).</li></ul>
<p><b>б)</b> На \([\pi;\,2{,}5\pi]\): \(\pi,\ 2\pi\) и \(-\frac\pi3+2\pi=\frac{5\pi}3\).</p>`,
      answer: String.raw`а) \(\pi k;\ -\frac\pi3+2\pi k\); б) \(\pi;\ \frac{5\pi}3;\ 2\pi\)`
    },
    {
      title: 'Показательное с тригонометрией (замена)',
      problem: String.raw`<p>а) Решите уравнение \(9^{\sin x}+9^{-\sin x}=\dfrac{10}{3}\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[\frac{5\pi}{2};\,4\pi\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> Замена \(t=9^{\sin x}\gt0\): \(t+\frac1t=\frac{10}3\iff3t^2-10t+3=0\), \(t=3\) или \(t=\frac13\).</p>
<p>\(9^{\sin x}=3\Rightarrow\sin x=\frac12\); \(9^{\sin x}=\frac13\Rightarrow\sin x=-\frac12\). Вместе: \(\sin x=\pm\frac12\iff x=\pm\frac\pi6+\pi k\).</p>
<p><b>б)</b> Отрезок \([2{,}5\pi;\,4\pi]\). Серия \(\frac\pi6+\pi k\): \(\frac{19\pi}6\approx3{,}17\pi\). Серия \(-\frac\pi6+\pi k\): \(\frac{17\pi}6\approx2{,}83\pi\), \(\frac{23\pi}6\approx3{,}83\pi\).</p>`,
      answer: String.raw`а) \(\pm\frac\pi6+\pi k,\ k\in\mathbb Z\); б) \(\frac{17\pi}6;\ \frac{19\pi}6;\ \frac{23\pi}6\)`
    },
    {
      title: 'Показательное уравнение (отбор с логарифмами)',
      problem: String.raw`<p>а) Решите уравнение \(8^x-7\cdot4^x-2^{x+4}+112=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \([\log_25;\ \log_211]\).</p>`,
      solution: String.raw`<p><b>а)</b> Замена \(t=2^x\gt0\): \(t^3-7t^2-16t+112=0\). Группируем:</p>
\[t^2(t-7)-16(t-7)=(t-7)(t-4)(t+4)=0.\]
<p>\(t=7\), \(t=4\) (\(t=-4\lt0\) не подходит). \(2^x=7\Rightarrow x=\log_27\); \(2^x=4\Rightarrow x=2\).</p>
<p><b>б)</b> Функция \(\log_2\) возрастает: \(2=\log_24\lt\log_25\) — корень 2 не входит; \(\log_25\lt\log_27\lt\log_211\) — входит.</p>`,
      answer: String.raw`а) \(2;\ \log_27\); б) \(\log_27\)`
    },
    {
      title: 'Логарифмическое уравнение (замена)',
      problem: String.raw`<p>а) Решите уравнение \(2\log_2^2(2\cos x)-9\log_2(2\cos x)+4=0\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-2\pi;\,-\frac{\pi}{2}\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> ОДЗ: \(\cos x\gt0\). Замена \(t=\log_2(2\cos x)\): \(2t^2-9t+4=0\), \(t=4\) или \(t=\frac12\).</p>
<ul><li>\(t=4\): \(2\cos x=16\), \(\cos x=8\) — решений нет.</li>
<li>\(t=\frac12\): \(2\cos x=\sqrt2\), \(\cos x=\frac{\sqrt2}2\gt0\) (ОДЗ выполнена) \(\Rightarrow x=\pm\frac\pi4+2\pi k\).</li></ul>
<p><b>б)</b> На \([-2\pi;-0{,}5\pi]\): \(\frac\pi4-2\pi=-\frac{7\pi}4\). (\(-\frac\pi4\gt-\frac\pi2\), \(-\frac{9\pi}4\lt-2\pi\) — не входят.)</p>`,
      answer: String.raw`а) \(\pm\frac\pi4+2\pi k\); б) \(-\frac{7\pi}4\)`
    },
    {
      title: 'Логарифм с тригонометрией внутри',
      problem: String.raw`<p>а) Решите уравнение \(\log_4\left(2^{2x}-\sqrt3\cos x-6\sin^2x\right)=x\).</p><p>б) Найдите все корни этого уравнения, принадлежащие отрезку \(\left[-\frac{7\pi}{2};\,-2\pi\right]\).</p>`,
      solution: String.raw`<p><b>а)</b> По определению логарифма \(2^{2x}-\sqrt3\cos x-6\sin^2x=4^x\) (аргумент автоматически положителен, так как равен \(4^x\gt0\)). Так как \(2^{2x}=4^x\):</p>
\[\sqrt3\cos x+6\sin^2x=0\iff6\cos^2x-\sqrt3\cos x-6=0.\]
<p>\(\cos x=\frac{\sqrt3\pm\sqrt{147}}{12}=\frac{\sqrt3\pm7\sqrt3}{12}\): \(\frac{2\sqrt3}{3}\gt1\) — не подходит, \(-\frac{\sqrt3}2\) — подходит. \(x=\pm\frac{5\pi}6+2\pi k\).</p>
<p><b>б)</b> На \([-3{,}5\pi;\,-2\pi]\): \(\frac{5\pi}6-4\pi=-\frac{19\pi}6\approx-3{,}17\pi\) и \(-\frac{5\pi}6-2\pi=-\frac{17\pi}6\approx-2{,}83\pi\).</p>`,
      answer: String.raw`а) \(\pm\frac{5\pi}6+2\pi k,\ k\in\mathbb Z\); б) \(-\frac{19\pi}6;\ -\frac{17\pi}6\)`
    }
  ]
});
