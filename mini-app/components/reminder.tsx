"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Reminder() {
  const [text, setText] = useState<string>("");
  const [reminder, setReminder] = useState<string>("");

  const handleGenerate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (text.trim() !== "") {
      setReminder(`Reminder: ${text.trim()}`);
    } else {
      setReminder("");
    }
  };

  return (
    <div className="w-full max-w-md mt-4">
      <Input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        className="w-full"
      />
      <Button
        type="button"
        variant="outline"
        className="mt-2"
        onClick={handleGenerate}
      >
        Generate
      </Button>
      {reminder && (
        <p className="mt-4 text-lg">{reminder}</p>
      )}
    </div>
  );
}
