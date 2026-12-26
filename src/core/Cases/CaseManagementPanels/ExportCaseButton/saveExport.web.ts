const saveExport = (fileName: string, payload: string): Promise<void> => {
  const url = URL.createObjectURL(
    new Blob([payload], { type: 'application/json;charset=utf-8' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return Promise.resolve();
};

export default saveExport;
