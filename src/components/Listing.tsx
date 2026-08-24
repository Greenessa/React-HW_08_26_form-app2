import type { Note } from "../types/Note";

function Listing({ notes, onDelete, onEdit }: { notes: Note[], onDelete: (index: number) => void, onEdit: (index: number) => void}) {
  
  const formatDate = (date: Date) => date.toLocaleDateString('ru-RU');
  if (notes.length > 0) {
    return (
      <div className="table-body" id="tableBody" >
        {notes.map((note, index) => {
          return (
              <div className="table-row" data-date={formatDate(note.date)} key={note.date.getTime()} >
                  <div className="col-date">
                  {formatDate(note.date)}
                  </div>
                  <div className="col-distance">{note.distance}</div>
                  <div className="col-actions">
                      <button className="action-btn edit-btn" 
                      title="Редактировать"
                      onClick={() => onEdit(index)}>✎</button>
                      <button className="action-btn delete-btn" 
                      title="Удалить"
                      onClick={() => onDelete(index)}>✕</button>
                  </div>
              </div>
              )
            })
          }
      </div>
    )
  } else {
    return (
      <div className="table-body" id="tableBody" >
        <div className="empty-state">Нет данных о тренировках</div>
      </div>
    )
  }
}  

export default Listing