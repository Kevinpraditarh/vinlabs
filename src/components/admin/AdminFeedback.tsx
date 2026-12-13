"use client";

import React from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

export function AdminToast({
  message,
  type = "success",
  onClose,
}: {
  message: string | null;
  type?: "success" | "error";
  onClose: () => void;
}) {
  if (!message) return null;
  return (
    <div
      role="status"
      className={`fixed right-5 bottom-5 z-[100] flex items-center gap-3 border px-4 py-3 text-sm shadow-xl ${
        type === "success"
          ? "border-[#D7FF64] bg-[#1C2229] text-[#F2F3EE]"
          : "border-red-400 bg-[#2A1619] text-red-100"
      }`}
    >
      {type === "success" ? (
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D7FF64]" />
      ) : (
        <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
      )}
      <span>{message}</span>
      <button type="button" onClick={onClose} className="ml-2 text-white/60 hover:text-white">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
  loading = false,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md border border-white/15 bg-[#1C2229] p-6">
        <h3 className="font-editorial text-xl font-semibold text-[#F2F3EE]">{title}</h3>
        <p className="mt-2 text-sm text-[#8C9BAA]">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="border border-white/15 px-4 py-2 text-xs font-medium text-[#CFD5DB] hover:text-white"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="bg-red-500 px-4 py-2 text-xs font-semibold text-white hover:bg-red-600 disabled:opacity-50"
          >
            {loading ? "Processing..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
