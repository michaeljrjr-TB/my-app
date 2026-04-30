import {
  Heart,
  Trash2,
  FileText,
  CheckCircle2,
  Circle,
  Book as BookIcon,
} from "lucide-react";
import { Button } from "../atoms/Button";
import { Badge } from "../atoms/Badge";

export const BookCard = ({
  book,
  onToggleFavorite,
  onToggleStatus,
  onDelete,
  onViewPdf,
}) => (
  <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-2xl overflow-hidden flex flex-col group hover:bg-zinc-900 transition-all duration-300">
    <div className="h-40 bg-zinc-800/50 relative flex items-center justify-center">
      {book.cover ? (
        <img
          src={book.cover}
          className="w-full h-full object-cover opacity-80"
          alt=""
        />
      ) : (
        <BookIcon size={40} className="text-zinc-700" />
      )}

      <div className="absolute top-3 left-3">
        <Badge
          active={book.isComplete}
          icon={book.isComplete ? CheckCircle2 : Circle}
        >
          {book.isComplete ? "Selesai" : "Belum"}
        </Badge>
      </div>

      <button
        onClick={() => onToggleFavorite(book.id)}
        className={`absolute top-3 right-3 p-1.5 rounded-lg backdrop-blur-md border transition-all ${
          book.isFavorite
            ? "bg-red-500/20 text-red-500 border-red-500/20"
            : "bg-zinc-900/60 text-zinc-400 border-zinc-700/50"
        }`}
      >
        <Heart size={16} fill={book.isFavorite ? "currentColor" : "none"} />
      </button>
    </div>

    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-zinc-100 font-semibold line-clamp-1">{book.title}</h3>
      <p className="text-zinc-500 text-xs mb-4">
        {book.author} • {book.year}
      </p>

      <div className="mt-auto space-y-2">
        {book.pdfData && (
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => onViewPdf(book)}
          >
            <FileText size={14} className="text-blue-400" /> Baca PDF
          </Button>
        )}
        <Button
          variant={book.isComplete ? "secondary" : "primary"}
          className="w-full"
          onClick={() => onToggleStatus(book.id)}
        >
          {book.isComplete ? "Tandai Belum" : "Tandai Selesai"}
        </Button>
        <Button
          variant="danger"
          className="w-full sm:hidden"
          onClick={() => onDelete(book.id)}
        >
          <Trash2 size={14} /> Hapus
        </Button>
      </div>
    </div>
  </div>
);
