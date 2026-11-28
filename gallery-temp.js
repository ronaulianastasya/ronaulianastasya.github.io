
        const galleries = {
            ta: {
                subtitle: "PROJECT DOCUMENTATION / 01",
                title: "Dokumentasi Sistem Informasi",
                description: "Dokumentasi tampilan website Sistem Informasi Layanan Aspirasi dan Pengaduan Masyarakat Disparpora Kabupaten Lima Puluh Kota.",
                total: 20,
                totalText: "Galeri Website (20 gambar)",
                fileName: (index) => {
                    const number = index < 10
                        ? String(index).padStart(2, "0")
                        : String(index).padStart(3, "0");

                    return `ta-web-${number}.png`;
                },
                label: "Galeri Website",
                alt: "Tampilan website tugas akhir"
            },
            kasir: {
                subtitle: "PROJECT DOCUMENTATION / 02",
                title: "Dokumentasi Aplikasi Kasir",
                description: "Dokumentasi tampilan aplikasi kasir dan pengiriman toko beras yang dikembangkan menggunakan Flutter.",
                total: 12,
                totalText: "Galeri Aplikasi (12 gambar)",
                fileName: (index) => {
                    const number = String(index).padStart(2, "0");
                    const space = index === 5 ? " " : "";

                    return `kasir-app-${number}${space}.jpeg`;
                },
                label: "Galeri Aplikasi",
                alt: "Tampilan aplikasi kasir"
            }
        };

        const selectedGallery = new URLSearchParams(window.location.search).get("project");
        const gallery = Object.prototype.hasOwnProperty.call(galleries, selectedGallery)
            ? galleries[selectedGallery]
            : null;
        const galleryGrid = document.querySelector("[data-gallery-grid]");

        if (gallery) {
            document.querySelector(".project-gallery-page").dataset.galleryType = selectedGallery;
            document.title = `${gallery.title} | Ronauli Anastasya Situmorang`;
            document.querySelector("[data-gallery-subtitle]").textContent = gallery.subtitle;
            document.querySelector("[data-gallery-title]").textContent = gallery.title;
            document.querySelector("[data-gallery-description]").textContent = gallery.description;
            document.querySelector("[data-gallery-total]").textContent = gallery.totalText;

            const createGalleryItem = (index) => {
                const fileName = gallery.fileName(index);
                const imagePath = `../assets/img/projects/${fileName}`;
                const item = document.createElement("a");
                const image = document.createElement("img");
                const label = document.createElement("span");

                item.href = imagePath;
                item.target = "_blank";
                item.rel = "noopener noreferrer";
                item.className = "project-gallery-item";

                image.src = imagePath;
                image.alt = `${gallery.alt} ${index}`;
                image.loading = "lazy";

                label.textContent = `${gallery.label} ${String(index).padStart(2, "0")}`;

                item.append(image, label);
                return item;
            };

            if (selectedGallery === "ta") {
                galleryGrid.remove();

                const sections = [
                    { title: "Halaman Sisi Masyarakat", start: 1, end: 12 },
                    { title: "Halaman Sisi Admin", start: 13, end: 20 }
                ];

                const galleryPage = document.querySelector(".project-gallery-page");

                sections.forEach((sectionData) => {
                    const section = document.createElement("section");
                    const heading = document.createElement("h2");
                    const grid = document.createElement("div");

                    section.className = "project-gallery-section";
                    heading.className = "project-gallery-section-title";
                    heading.textContent = sectionData.title;
                    grid.className = "project-gallery-grid";
                    grid.setAttribute("aria-label", sectionData.title);

                    for (let index = sectionData.start; index <= sectionData.end; index++) {
                        grid.append(createGalleryItem(index));
                    }

                    section.append(heading, grid);
                    galleryPage.append(section);
                });
            } else {
                for (let index = 1; index <= gallery.total; index++) {
                    galleryGrid.append(createGalleryItem(index));
                }
            }
        } else {
            document.querySelector("[data-gallery-subtitle]").textContent = "PROJECT DOCUMENTATION";
            document.querySelector("[data-gallery-title]").textContent = "Galeri tidak ditemukan";
            document.querySelector("[data-gallery-description]").textContent =
                "Galeri yang diminta tidak tersedia. Silakan kembali ke halaman proyek.";
            document.querySelector("[data-gallery-total]").hidden = true;
        }
    