export const handleFileChange = (
  event: React.ChangeEvent<HTMLInputElement>,
  setFiles: React.Dispatch<React.SetStateAction<File[]>>
) => {
  if (event.target.files) {
    setFiles((prev) => [...prev, ...Array.from(event.target.files as FileList)]);
  }
};

export const handleDrop = (
  event: React.DragEvent<HTMLDivElement>,
  setFiles: React.Dispatch<React.SetStateAction<File[]>>
) => {
  event.preventDefault();
  const droppedFiles = Array.from(event.dataTransfer.files);
  setFiles((prev) => [...prev, ...droppedFiles]);
};

export const removeFile = (
  index: number,
  setFiles: React.Dispatch<React.SetStateAction<File[]>>
) => {
  setFiles((prev) => prev.filter((element, i) => i !== index));
};