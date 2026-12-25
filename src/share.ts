export function inviteShareUrl() {
  return `${window.location.origin}${window.location.pathname}`;
}

export async function shareInvite(title: string, text: string) {
  const url = inviteShareUrl();

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text, url });
      return "shared" as const;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled" as const;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    return "copied" as const;
  } catch {
    const field = document.createElement("textarea");
    field.value = url;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (copied) return "copied" as const;
    window.prompt("Davetiye bağlantısını kopyalayın", url);
    return "copied" as const;
  }
}
