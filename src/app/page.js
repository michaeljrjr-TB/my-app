"use client";
import { useState } from "react";
import { MainLayout } from "@/components/templates/MainLayout";
import { BookCard } from "@/components/organisms/BookCard";
import { Button } from "@/components/atoms/Button";
import { Plus } from "lucide-react";

export default function LibraryPage() {
  const [books, setBooks] = useState([...]); // State dari kode awal
  const [activeTab, setActiveTab] = useState("home");

  // Handler Actions sama seperti sebelumnya...

  return (
    <MainLayout 
      navbar={<header>...</header>} // Organisme Navbar
      mobileNav={<nav>...</nav>}    // Organisme MobileNav
    >
      {/* Konten sesuai tab */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {books.map(book => (
          <BookCard 
            key={book.id} 
            book={book} 
            onToggleFavorite={handleToggleFavorite}
            onToggleStatus={handleToggleStatus}
            // ...props lainnya
          />
        ))}
      </div>
    </MainLayout>
  );
}