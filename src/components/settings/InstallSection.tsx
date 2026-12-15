"use client";

import { useSyncExternalStore } from "react";
import { Button, Card } from "@/components/ui/layout";
import { promptInstall, readInstallMode, subscribeInstall, type InstallMode } from "@/lib/install";

const guides: Record<InstallMode, string> = {
  installed: "Bạn đang mở Sổ Trọ như một ứng dụng.",
  prompt: "Thêm Sổ Trọ vào màn hình chính để mở nhanh như một ứng dụng.",
  ios: "Trên iPhone, iPad: bấm nút Chia sẻ của trình duyệt, rồi chọn “Thêm vào MH chính”.",
  manual: "Mở menu của trình duyệt, rồi chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”.",
};

/** Cài web lên màn hình chính: một nút nếu trình duyệt cho phép, không thì hướng dẫn. */
export function InstallSection() {
  // Phía server chưa biết thiết bị nào nên chưa hiện.
  const mode = useSyncExternalStore(subscribeInstall, readInstallMode, () => null);
  if (!mode) return null;

  return (
    <Card title="Cài lên điện thoại">
      <p className="text-sm text-muted">{guides[mode]}</p>
      {mode === "prompt" && (
        <Button variant="soft" className="self-start" onClick={promptInstall}>
          Cài ứng dụng
        </Button>
      )}
    </Card>
  );
}
