<script setup>
import { ref } from 'vue'

const navItems = [
  { id: 'home', label: 'Главная' },
  { id: 'objects', label: 'Объекты' },
  { id: 'about', label: 'Обо мне' },
  { id: 'contacts', label: 'Контакты' }
]

const heroButtons = [
  { text: 'Подобрать объект', title: 'Подбор объекта', color: 'primary' },
  { text: 'Консультация', title: 'Консультация', variant: 'outlined' }
]

const advantages = [
  { icon: 'mdi-shield-check-outline', title: 'Безопасная сделка', text: 'Полное сопровождение' },
  { icon: 'mdi-clock-outline', title: 'Экономия времени', text: 'Подбор лучших вариантов' },
  { icon: 'mdi-headset-outline', title: 'Поддержка на всех этапах', text: 'От поиска до регистрации' }
]

const categories = [
  { title: 'Квартиры', image: 'https://plitkamoscow.ru/upload/iblock/a71/96jttrbw10evyfai6tqp7iud6v6mhhtd/oshuhqx_min.jpg' },
  { title: 'Дома', image: 'https://i.pinimg.com/originals/ab/9c/97/ab9c972a65d982820d3b57b93f396562.png' },
  { title: 'Коммерция', image: 'https://static.vecteezy.com/system/resources/thumbnails/046/249/037/small_2x/modern-office-with-desk-and-chairs-in-front-of-a-window-free-photo.jpg' }
]




const snackbar = ref(false)
const snackbarText = ref('')

</script>

<template>
  <v-app>

    <v-app-bar flat color="surface" height="72">
      <v-container class="d-flex align-center fill-height">
        <v-icon icon="mdi-home-outline" size="34" color="primary" class="mr-3" />
        <div>
          <div class="font-weight-bold">Иванов Алексей</div>
          <div class="text-caption text-medium-emphasis">Риелтор в Краснодаре</div>
        </div>
        <v-spacer />
        <div class="d-none d-md-flex ga-2">
          <v-btn
            v-for="item in navItems" :key="item.id" rounded="lg"
            :variant="activeSection === item.id ? 'tonal' : 'text'"
            :color="activeSection === item.id ? 'primary' : undefined"
            @click=""
          >
            {{ item.label }}
          </v-btn>
        </div>
        <v-spacer />
        <v-btn color="primary" rounded="lg" prepend-icon="mdi-phone" :href="`tel:${PHONE}`">
          +7 (918) 123-45-67
        </v-btn>
        <v-btn class="ml-2 d-md-none" icon="mdi-menu" variant="text"
               @click="" />
      </v-container>
    </v-app-bar>

    <v-expand-transition>
      <v-sheet v-if="mobileMenu" class="d-md-none pa-2" elevation="2">
        <v-list>
          <v-list-item
            v-for="item in navItems" :key="item.id" :title="item.label"
            @click="; mobileMenu = false"
          />
        </v-list>
      </v-sheet>
    </v-expand-transition>

    <v-main>
      <section id="home" class="hero">
        <v-container class="hero-content">
          <h1 class="hero-title font-weight-bold">
            Недвижимость<br />в <span class="text-primary">Краснодаре</span>
          </h1>
          <p class="hero-subtitle mt-4">
            Помогу выгодно купить, продать<br />или арендовать недвижимость
          </p>
          <div class="d-flex flex-wrap ga-3 mt-8">
            <v-btn
              v-for="btn in heroButtons" :key="btn.title"
              :color="btn.color" :variant="btn.variant || 'flat'"
              size="x-large" rounded="lg" class="font-weight-bold"
              append-icon="mdi-arrow-right" @click=""
            >
              {{ btn.text }}
            </v-btn>
          </div>
        </v-container>
      </section>

      <v-container class="py-10">
        <v-row justify="center">
          <v-col v-for="adv in advantages" :key="adv.title" cols="12" sm="4" class="text-center">
            <div class="d-flex align-center justify-center ga-3">
              <v-icon :icon="adv.icon" size="40" color="primary" />
              <div class="text-left">
                <div class="font-weight-bold">{{ adv.title }}</div>
                <div class="text-body-2 text-medium-emphasis">{{ adv.text }}</div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>

      <section id="objects" class="pb-10">
        <v-container>
          <h2 class="text-h4 font-weight-bold mb-6">Подбор недвижимости</h2>
          <v-row>
            <v-col v-for="cat in categories" :key="cat.title" cols="12" sm="4">
              <v-card rounded="xl" height="260" class="category-card"
                      @click="notify(`Подбор: ${cat.title}`)">
                <v-img :src="cat.image" height="260" cover>
                  <div class="d-flex flex-column justify-end fill-height pa-5 card-overlay">
                    <div class="d-flex align-end justify-space-between">
                      <span class="text-h5 font-weight-bold text-white">{{ cat.title }}</span>
                      <v-avatar size="44" color="rgba(255,255,255,.25)">
                        <v-icon icon="mdi-arrow-right" color="white" />
                      </v-avatar>
                    </div>
                  </div>
                </v-img>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <section id="about" class="pb-10">
        <v-container>
          <v-sheet rounded="xl" class="pa-8 pa-md-10 bg-grey-lighten-4">
            <v-row align="center">
              <v-col cols="12" md="7">
                <h2 class="text-h4 font-weight-bold">Получите консультацию</h2>
                <p class="mt-3 text-medium-emphasis">
                  Расскажу о подходящих вариантах<br />и отвечу на ваши вопросы
                </p>
                <v-btn
                  color="secondary" size="x-large" rounded="lg"
                  class="mt-6 font-weight-bold" append-icon="mdi-arrow-right"
                  @click=""
                >
                  Связаться
                </v-btn>
              </v-col>
            </v-row>
          </v-sheet>
        </v-container>
      </section>
    </v-main>

    <v-footer id="contacts" class="bg-surface border-t pt-6">
      <v-container>
        <v-row align="center" no-gutters>
          <v-col cols="12" md="6" class="text-body-2 text-medium-emphasis">
            © 2026 Иванов Алексей. Услуги риелтора в Краснодаре
          </v-col>
          <v-col cols="12" md="6">
            <div class="d-flex flex-wrap ga-6 justify-md-end">
              <a class="contact-link d-flex align-center ga-2">
                <v-icon color="primary" /> +7 (918) 123-45-67
              </a>
              <a class="contact-link d-flex align-center ga-2"
                 href="mailto:ivanov.realtor@mail.ru">
                <v-icon color="primary" /> ivanov.realtor@mail.ru
              </a>
              <span class="d-flex align-center ga-2">
                <v-icon color="primary" /> Краснодар
              </span>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>

    <v-snackbar v-model="snackbar" color="success" timeout="3000">{{ snackbarText }}</v-snackbar>
  </v-app>
</template>

<style>
body {
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}

.hero {
  min-height: 520px;
  background:
    linear-gradient(
      90deg,
      rgba(247, 245, 242, .96) 0%,
      rgba(247, 245, 242, .6) 45%,
      rgba(247, 245, 242, .05) 100%
    ),
    url('https://olimpstroyservis.ru/images/detailed/17/4_yb2t-1p.jpg') center / cover no-repeat;
}

.hero-content { padding-top: 72px; }

.hero-title {
  font-size: clamp(2.4rem, 6vw, 4rem);
  line-height: 1.1;
}

.hero-subtitle {
  font-size: clamp(1rem, 2.2vw, 1.35rem);
}



.category-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, .1);
}



.contact-link {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.contact-link:hover {
  color: #c89b5e;
}
</style>
