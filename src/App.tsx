import { useState } from "react";
import Listing from "./components/Listing";
import type { Note } from "./types/Note";
import "./App.css";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [formData, setFormData] = useState<Note>({
    date: new Date(),
    distance: 0,
  });
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Преобразование Date в "YYYY-MM-DD" для инпута (чтобы показывать текущую дату или при редактировании)
  const toInputDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "date") {
      if (!value) {
        setFormData((prev) => ({ ...prev, date: new Date() }));
        return;
      }
      const [year, month, day] = value.split("-").map(Number);
      const newDate = new Date(year, month - 1, day);
      setFormData((prev) => ({ ...prev, date: newDate }));
    } else if (name === "distance") {
      const num = parseFloat(value);
      setFormData((prev) => ({ ...prev, distance: isNaN(num) ? 0 : num }));
    }
  };

 
  const handleSubmit = (data: Note) => {
    setNotes((prevNotes) => {
      let newNotes: Note[];

      if (editingIndex !== null) {
        
        const withoutOld = prevNotes.filter((_, i) => i !== editingIndex);
        //  добавляем обновлённую запись
        newNotes = addOrUpdateNote(withoutOld, data);
        setEditingIndex(null); // сброс
      } else {
        // ---- ДОБАВЛЕНИЕ ----
        newNotes = addOrUpdateNote(prevNotes, data);
      }

      // Сортировка 
      newNotes.sort((a, b) => b.date.getTime() - a.date.getTime());
      return newNotes;
    });
  };

  // функция - добавляет запись или суммирует с существующей
  const addOrUpdateNote = (notesArray: Note[], newNote: Note): Note[] => {
    const existingIndex = notesArray.findIndex(
      (note) => note.date.getTime() === newNote.date.getTime()
    );
    if (existingIndex !== -1) {
      // Обновляем существующую запись (суммируем расстояние)
      const updated = [...notesArray];
      updated[existingIndex] = {
        ...updated[existingIndex],
        distance: Math.round((updated[existingIndex].distance + newNote.distance) * 10) / 10,
      };
      return updated;
    } else {
      // Добавляем новую запись
      return [...notesArray, newNote];
    }
  };

  // Начать редактирование
  const handleEdit = (index: number) => {
    const noteToEdit = notes[index];
    setFormData({
      date: new Date(noteToEdit.date), // копия даты
      distance: noteToEdit.distance,
    });
    setEditingIndex(index);
  };

  // Удаление записи
  const handleDelete = (index: number) => {
    setNotes((prev) => prev.filter((_, i) => i !== index));
    // если удаляем редактируемую запись, сбросить editingIndex
    if (editingIndex === index) setEditingIndex(null);
  };

  return (
    <div className="container">
      <div className="form-container">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(formData);
          }}
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Дата</label>
              <input
                type="date"
                id="date"
                name="date"
                value={toInputDate(formData.date)}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="distance">Пройдено км</label>
              <input
                type="number"
                id="distance"
                name="distance"
                placeholder="5.7"
                step="0.1"
                min="0"
                value={formData.distance}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="submit-btn">
               OK
            </button>
            {editingIndex !== null && (
              <button
                type="button"
                className="submit-btn"
                onClick={() => {
                  setEditingIndex(null);
                  // сбросить форму 
                  setFormData({ date: new Date(), distance: 0 });
                }}
              >
                Отмена
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="data-table">
        <div className="table-header">
          <div className="col-date">Дата</div>
          <div className="col-distance">Пройдено км</div>
          <div className="col-actions">Действия</div>
        </div>
        <Listing notes={notes} onDelete={handleDelete} onEdit={handleEdit} />
      </div>
    </div>
  );
}

export default App;