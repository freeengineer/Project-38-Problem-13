import { useState } from "react";

// Bu form bileşeninde bir kullanıcının adını, soyadını ve saat dilimini girmesi isteniyor.
// 1. Formun hemen yanında adı, soyadı ve saat dilimini görüntüleyin (örn. "Adınız: Namık, Soyadınız: Korona, Zaman Dilimi: Doğu Standart Saati").
// 2. Ad, soyad veya saat dilimi alanlarından herhangi biri boş bırakıldığında "Kaydet" butonunu devre dışı bırakın.
// 3. Zaman dilimi seçimi için daha fazla seçenek ekleyin ve bu seçeneklerin daha kullanıcı dostu bir görünüme sahip olmasını sağlayın.
// 4. Form alanlarına girilen değerlerin görsel geri bildirimini sağlamak için Tailwind ile aşağıdaki düzenlemeleri yapın:
//    - Form alanlarına doğru değer girildiğinde (örneğin boş değilse) yeşil bir kenar çizgisi gösterin.
//    - Form alanları boş bırakıldığında veya yanlış değer girildiğinde kırmızı bir kenar çizgisi gösterin.
// 5. "Kaydet" butonuna tıklandığında, doldurulan bilgileri console.log ile görüntüleyin.
// Bonus: Responsive tasarım için, mobil cihazlarda formun alanlarını dikey bir düzene göre hizalayın.

export default function PersonalInfo() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [timezone, setTimezone] = useState("Pasifik Standart Saati");

  const isFormValid = firstname && lastname && timezone;

  return (
    <div className="bg-gray-800 h-screen divide-y divide-white/5">
      <div className="grid max-w-7xl grid-cols-1 gap-x-8 gap-y-10 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="border-white border-2 text-lg leading-6 text-gray-400 px-14 py-10 mt-6">
          <h2 className="text-xl font-semibold font leading-7 text-white text-center">
            Kullanıcı Bilgileri
          </h2>
          <p className="mt-4">{`Adınız: ${firstname || ""}`}</p>
          <p className="mt-4">{`Soyadınız: ${lastname || ""}`}</p>
          <p className="mt-4">{`Zaman Dilimi: ${timezone || ""}`}</p>
        </div>

        <form className="md:col-span-2 ml-10 mt-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:max-w-xl sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label
                htmlFor="first-name"
                className="block text-sm font-medium leading-6 text-white"
              >
                Adınız
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  name="first-name"
                  id="first-name"
                  autoComplete="given-name"
                  onChange={(e) => setFirstname(e.target.value)}
                  className={`block w-full rounded-md border-2 py-1.5 text-white shadow-sm ring-inset
                  ${
                    firstname.length > 2
                      ? "border-green-500 focus:border-green-600 focus:ring-green-600"
                      : "border-red-500 focus:border-red-600 focus:ring-red-600"
                  }bg-white/5 sm:text-sm sm:leading-6`}
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="last-name"
                className="block text-sm font-medium leading-6 text-white"
              >
                Soyadınız
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  name="last-name"
                  id="last-name"
                  autoComplete="family-name"
                  onChange={(e) => setLastname(e.target.value)}
                  className={`block w-full rounded-md border-2 py-1.5 text-white shadow-sm ring-inset
                  ${
                    lastname.length > 2
                      ? "border-green-500 focus:border-green-600 focus:ring-green-600"
                      : "border-red-500 focus:border-red-600 focus:ring-red-600"
                  }bg-white/5 sm:text-sm sm:leading-6`}
                />
              </div>
            </div>

            <div className="col-span-full">
              <label
                htmlFor="timezone"
                className="block text-sm font-medium leading-6 text-white"
              >
                Zaman Dilimi
              </label>
              <div className="mt-2">
                <select
                  id="timezone"
                  name="timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className={`block w-full rounded-md border-2 py-2 text-white shadow-sm ring-inset px-1 
                  ${
                    firstname.length > 2
                      ? "border-green-500 focus:border-green-600 focus:ring-green-600"
                      : "border-red-500 focus:border-red-600 focus:ring-red-600"
                  }bg-white/5 sm:text-sm sm:leading-6 [&_*]:text-black`}
                >
                  <option className="py-2">Pasifik Standart Saati</option>
                  <option className="py-2">Doğu Standart Saati</option>
                  <option>Greenwich Ortalama Saati</option>
                  <option>Orta Avrupa Saati</option>
                  <option>Hindistan Standart Saati</option>
                  <option>Japonya Standart Saati</option>
                  <option>Avustralya Doğu Saati</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 flex">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`rounded-md px-3 py-2 text-sm font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500
                ${
                  isFormValid
                    ? "bg-indigo-500 text-white hover:bg-indigo-400"
                    : "bg-indigo-300 text-gray-200 cursor-not-allowed"
                }`}
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
