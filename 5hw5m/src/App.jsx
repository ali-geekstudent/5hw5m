import React, { useRef, useMemo, useState } from "react";

export default function UseRefAndUseMemoExample() {
  // ---------- ЗАДАНИЕ 1 — useRef ----------
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = "";
  };

  // ---------- ЗАДАНИЕ 2 — useMemo ----------
  const [search, setSearch] = useState("");

  // Создаём массив из 1000 случайных чисел
  const numbers = useMemo(() => {
    return Array.from({ length: 1000 }, () => Math.floor(Math.random() * 10000));
  }, []); // генерируется один раз

  // Фильтруем только чётные числа
  const evenNumbers = useMemo(() => {
    return numbers.filter((num) => num % 2 === 0);
  }, [numbers]); // фильтрация происходит только при изменении массива

  // Поиск по числам
  const filteredNumbers = evenNumbers.filter((num) =>
    num.toString().includes(search)
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Задание 1 — useRef</h2>
      <input ref={inputRef} placeholder="Введите текст..." />
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleFocus}>Сфокусировать</button>
        <button onClick={handleClear} style={{ marginLeft: "8px" }}>
          Очистить
        </button>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <h2>Задание 2 — useMemo</h2>
      <input
        type="text"
        placeholder="Поиск по числам..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Всего чётных чисел: {evenNumbers.length}</p>
      <ul style={{ maxHeight: "200px", overflowY: "scroll", border: "1px solid #ccc", padding: "10px" }}>
        {filteredNumbers.map((num, index) => (
          <li key={index}>{num}</li>
        ))}
      </ul>
    </div>
  );
}
