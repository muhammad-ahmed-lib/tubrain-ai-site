window.downloadAssetFromUrl = function(url, fileName) {
    if (!url) return;
    // Fetch the asset as a blob to force clean direct file saving
    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error('Network response status: ' + response.status);
            return response.blob();
        })
        .then(blob => {
            const blobUrl = URL.createObjectURL(blob);
            const anchor = document.createElement("a");
            anchor.style.display = "none";
            anchor.href = blobUrl;
            anchor.download = fileName; // Forces the browser to save with exact file name
            document.body.appendChild(anchor);
            anchor.click();
            setTimeout(() => {
                document.body.removeChild(anchor);
                URL.revokeObjectURL(blobUrl);
            }, 1500);
        })
        .catch(err => {
            // Fallback for CDN endpoints that restrict direct JS fetch:
            // Trigger browser native download via anchor without forcing target="_blank"
            const anchor = document.createElement("a");
            anchor.style.display = "none";
            anchor.href = url;
            anchor.download = fileName;
            document.body.appendChild(anchor);
            anchor.click();
            setTimeout(() => {
                document.body.removeChild(anchor);
            }, 1500);
        });
};
