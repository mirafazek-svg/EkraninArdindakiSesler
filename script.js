/**
 * Siber Zorbalık Farkındalık Sergisi - JS İşlevleri
 * Güzel Konak İmam Hatip Ortaokulu Projesi
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobil Menü İşlemleri ---
    const mobileMenuIcon = document.getElementById('mobileMenuIcon');
    const navMenu = document.querySelector('.nav-menu');

    // Menü ikonuna tıklandığında menüyü aç/kapat
    mobileMenuIcon.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            mobileMenuIcon.innerHTML = '<span>&times;</span>';
        } else {
            mobileMenuIcon.innerHTML = '<span>&#9776;</span>';
        }
    });

    // Mobil menüdeki linklere tıklanınca menüyü otomatik kapat
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuIcon.innerHTML = '<span>&#9776;</span>';
        });
    });

    // --- 2. Hikayeler Veritabanı ---
    const stories = {
        "1": {
            title: "Sessiz Dışlanma",
            text: "<p>Sınıftaki herkesin olduğu bir WhatsApp grubundaydım. Bir akşam aniden, hiçbir sebep yokken gruptan çıkarıldım. Ertesi gün okulda kimse benimle konuşmadı, sanki görünmez olmuştum. Nedenini sorduğumda ise 'sadece bir şakaydı' deyip gülüp geçtiler ama bu şaka günlerce sürdü ve okula gitmek istemememe sebep oldu. Kendimi tamamen yalnız hissettim.</p>"
        },
        "2": {
            title: "Sahte Profilin Arkasındaki Yüz",
            text: "<p>Bir gün arkadaşım bana, benim adıma ve fotoğrafımla açılmış bir sahte sosyal medya hesabı gösterdi. O hesaptan okuldaki diğer çocuklara kaba mesajlar atılmış ve alay edilmişti. Herkese o hesabı benim açmadığımı, o kötü sözleri benim yazmadığımı kanıtlamaya çalışmak çok yorucuydu. İnsanların bana olan bakışlarının ve tavırlarının değiştiğini hissetmek beni derinden üzdü.</p>"
        },
        "3": {
            title: "Oyun Odasındaki Zorba",
            text: "<p>En sevdiğim çevrimiçi oyunda oldukça iyiydim. Ancak bir oyuncu, her oyuna girdiğimde mikrofonu açıp yeteneklerimle, sesimle ve oynayış tarzımla dalga geçmeye başladı. Başlarda umursamamaya ve sadece oyuna odaklanmaya çalıştım ama hakaretleri o kadar sistemli bir şekilde arttı ki, artık o oyunu oynamaktan soğudum. Sevdiğim bir hobim elimden alınmış gibi hissettim.</p>"
        },
        "4": {
            title: "Silinmeyen Kötü Yorumlar",
            text: "<p>Okulun yetenek gösterisinde şiir okuduğum bir videoyu evdeki bilgisayarımdan sosyal medyaya yüklemiştim. Çok heyecanlıydım ama birkaç kişi videonun altına görünüşümle ve ses tonumla ilgili çok kırıcı yorumlar yazdı. Yorumları sildim, hesapları engelledim ama sahte hesaplar açıp tekrar tekrar yazdılar. O günden beri kalabalık bir ortamda konuşmaktan veya kendimi ifade etmekten çok korkuyorum.</p>"
        },
        "5": {
            title: "Ortak Grupta Alay Konusu Olmak",
            text: "<p>Hafta sonu evdeyken sınıfın ortak sohbet grubuna ödevle ilgili bir soru sordum. Biri sorumun ekran görüntüsünü alıp, üzerine dalga geçici şeyler yazarak kendi aralarında kurdukları başka bir grupta paylaşmış. Pazartesi okula gittiğimde herkesin bundan haberi vardı. Evdeki odamda, bilgisayarımın başında bile kendimi güvende hissedememek çok kötüydü.</p>"
        },
        "6": {
            title: "İsimsiz ve Kırıcı Anketler",
            text: "<p>Akşam evde ders çalışırken bir arkadaşım bana bir link gönderdi. İnternette 'Sınıfın en sevilmeyen kişisi kim?' diye isimsiz bir anket açılmış ve en çok benim adım oylanmıştı. Bunu kimin başlattığını veya neden bana oy verdiklerini asla öğrenemedim. Ertesi sabah okula gidip o insanların yüzüne bakmak benim için tam bir kabustu.</p>"
        }
    };

    // --- 3. Modal (Pop-up) İşlemleri ---
    const modal = document.getElementById('storyModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalBody = document.getElementById('modalBody');
    const storyCards = document.querySelectorAll('.story-card');

    // Kartlara tıklandığında modalı aç
    storyCards.forEach(card => {
        card.addEventListener('click', () => {
            const storyId = card.getAttribute('data-story');
            const storyData = stories[storyId];
            
            if (storyData) {
                // Modal içeriğini doldur
                modalBody.innerHTML = `
                    <h3>${storyData.title}</h3>
                    ${storyData.text}
                `;
                
                // Modalı görünür yap
                modal.style.display = 'flex';
                
                // CSS animasyonunun tetiklenmesi için kısa gecikme
                setTimeout(() => {
                    modal.classList.add('show');
                }, 10);

                // Arkadaki sayfanın kaydırılmasını engelle
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Modalı kapatma fonksiyonu
    const closeModal = () => {
        modal.classList.remove('show');
        
        // Sayfa kaydırmayı tekrar aktif et
        document.body.style.overflow = 'auto';

        // CSS transition bittikten sonra display: none yap
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    };

    // Çarpı butonuna tıklanınca kapat
    closeModalBtn.addEventListener('click', closeModal);

    // Modalın dışındaki alana tıklanınca kapat
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // ESC tuşuna basılınca kapat
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

});
