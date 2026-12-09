<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import feather from 'feather-icons'

const props = defineProps({
    images: {
        type: Array,
        required: true,
    },
    captions: {
        type: Array,
        default: () => [],
    },
    projectName: {
        type: String,
        required: true,
    },
    labels: {
        type: Object,
        required: true,
    },
})

const activeIndex = ref(0)
const dialog = ref(null)
const hasMany = computed(() => props.images.length > 1)
const activeItem = computed(() => props.images[activeIndex.value])

const isVideo = (url) => typeof url === 'string' && /\.(mp4|webm|ogg)$/i.test(url)
const captionOf = (index) => props.captions[index] || `${props.projectName} · ${index + 1}`
const showLabel = (index) => props.labels.show.replace('{{index}}', String(index + 1))

const select = (index) => {
    const total = props.images.length
    activeIndex.value = (index + total) % total
}

const previous = () => select(activeIndex.value - 1)
const next = () => select(activeIndex.value + 1)

const onKeydown = (event) => {
    if (event.key === 'ArrowLeft') {
        event.preventDefault()
        previous()
    } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        next()
    }
}

const openViewer = () => {
    dialog.value?.showModal()
    nextTick(() => feather.replace())
}

const closeViewer = () => dialog.value?.close()

onMounted(() => nextTick(() => feather.replace()))

const onDialogClick = (event) => {
    if (event.target === dialog.value) closeViewer()
}
</script>

<template>
    <div
        class="project-gallery"
        role="region"
        :aria-label="labels.region"
        tabindex="0"
        @keydown="onKeydown"
    >
        <figure class="project-gallery-stage group">
            <template v-for="(item, index) in images" :key="item">
                <video
                    v-if="isVideo(item)"
                    v-show="activeIndex === index"
                    :src="item"
                    class="project-gallery-media"
                    autoplay
                    muted
                    loop
                    playsinline
                    disableremoteplayback
                    :aria-label="captionOf(index)"
                ></video>
                <img
                    v-else
                    v-show="activeIndex === index"
                    :src="item"
                    :alt="captionOf(index)"
                    class="project-gallery-media"
                    :loading="index === 0 ? 'eager' : 'lazy'"
                    decoding="async"
                />
            </template>

            <button
                v-if="!isVideo(activeItem)"
                type="button"
                class="project-gallery-zoom btn btn-circle btn-sm"
                :aria-label="labels.open"
                :title="labels.open"
                @click="openViewer"
            >
                <i data-feather="maximize-2" class="w-4"></i>
            </button>

            <template v-if="hasMany">
                <button
                    type="button"
                    class="project-gallery-arrow btn btn-circle btn-sm left-3"
                    :aria-label="labels.previous"
                    @click="previous"
                >
                    <i data-feather="chevron-left" class="w-4"></i>
                </button>
                <button
                    type="button"
                    class="project-gallery-arrow btn btn-circle btn-sm right-3"
                    :aria-label="labels.next"
                    @click="next"
                >
                    <i data-feather="chevron-right" class="w-4"></i>
                </button>
            </template>

            <figcaption class="project-gallery-caption" aria-live="polite">
                <span class="text-primary">{{ String(activeIndex + 1).padStart(2, '0') }}</span>
                <span class="text-base-content/40">
                    / {{ String(images.length).padStart(2, '0') }}</span
                >
                <span class="ml-3">{{ captionOf(activeIndex) }}</span>
            </figcaption>
        </figure>

        <ul v-if="hasMany" class="project-gallery-thumbs">
            <li v-for="(item, index) in images" :key="`thumb-${item}`">
                <button
                    type="button"
                    class="project-gallery-thumb"
                    :class="{ 'is-active': activeIndex === index }"
                    :aria-label="showLabel(index)"
                    :aria-current="activeIndex === index ? 'true' : undefined"
                    @click="select(index)"
                >
                    <video v-if="isVideo(item)" :src="item" muted preload="metadata"></video>
                    <img v-else :src="item" alt="" loading="lazy" decoding="async" />
                </button>
            </li>
        </ul>

        <dialog
            ref="dialog"
            class="project-gallery-viewer"
            :aria-label="captionOf(activeIndex)"
            @click="onDialogClick"
            @keydown="onKeydown"
        >
            <div class="flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
                <img
                    v-if="!isVideo(activeItem)"
                    :src="activeItem"
                    :alt="captionOf(activeIndex)"
                    class="max-h-[85vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                />
                <p class="text-base-content/80 m-0 font-mono text-xs">
                    {{ captionOf(activeIndex) }}
                </p>
            </div>
            <button
                type="button"
                class="btn btn-circle btn-sm absolute top-4 right-4"
                :aria-label="labels.close"
                @click="closeViewer"
            >
                <i data-feather="x" class="w-4"></i>
            </button>
            <template v-if="hasMany">
                <button
                    type="button"
                    class="btn btn-circle absolute top-1/2 left-4 -translate-y-1/2"
                    :aria-label="labels.previous"
                    @click="previous"
                >
                    <i data-feather="chevron-left" class="w-5"></i>
                </button>
                <button
                    type="button"
                    class="btn btn-circle absolute top-1/2 right-4 -translate-y-1/2"
                    :aria-label="labels.next"
                    @click="next"
                >
                    <i data-feather="chevron-right" class="w-5"></i>
                </button>
            </template>
        </dialog>
    </div>
</template>

<style scoped>
.project-gallery {
    outline: none;
}

.project-gallery:focus-visible .project-gallery-stage {
    outline: 2px solid var(--color-primary);
    outline-offset: 3px;
}

.project-gallery-stage {
    position: relative;
    margin: 0;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 1.25rem;
    border: 1px solid color-mix(in oklab, var(--color-base-content) 10%, transparent);
    background: color-mix(in oklab, var(--color-base-content) 4%, transparent);
}

.project-gallery-media {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
}

.project-gallery-zoom,
.project-gallery-arrow {
    position: absolute;
    z-index: 10;
    border: 1px solid color-mix(in oklab, var(--color-base-content) 12%, transparent);
    background: color-mix(in oklab, var(--color-base-100) 80%, transparent);
    backdrop-filter: blur(8px);
    opacity: 0;
    transition: opacity 0.2s ease;
}

.project-gallery-zoom {
    top: 0.75rem;
    right: 0.75rem;
}

.project-gallery-arrow {
    top: 50%;
    transform: translateY(-50%);
}

.project-gallery-stage:hover .project-gallery-zoom,
.project-gallery-stage:hover .project-gallery-arrow,
.project-gallery-zoom:focus-visible,
.project-gallery-arrow:focus-visible {
    opacity: 1;
}

@media (hover: none) {
    .project-gallery-zoom,
    .project-gallery-arrow {
        opacity: 1;
    }
}

.project-gallery-caption {
    position: absolute;
    inset: auto 0 0 0;
    z-index: 5;
    padding: 2.5rem 1rem 0.85rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: color-mix(in oklab, var(--color-base-content) 85%, transparent);
    background: linear-gradient(
        to top,
        color-mix(in oklab, var(--color-base-100) 92%, transparent),
        transparent
    );
}

.project-gallery-thumbs {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.75rem;
    overflow-x: auto;
    padding-bottom: 0.25rem;
}

.project-gallery-thumb {
    display: block;
    width: 6.5rem;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    border-radius: 0.6rem;
    border: 1px solid color-mix(in oklab, var(--color-base-content) 10%, transparent);
    opacity: 0.55;
    transition:
        opacity 0.2s ease,
        border-color 0.2s ease;
}

.project-gallery-thumb img,
.project-gallery-thumb video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
}

.project-gallery-thumb:hover,
.project-gallery-thumb:focus-visible,
.project-gallery-thumb.is-active {
    opacity: 1;
}

.project-gallery-thumb.is-active {
    border-color: var(--color-primary);
}

.project-gallery-viewer {
    width: 100vw;
    max-width: 100vw;
    height: 100vh;
    max-height: 100vh;
    margin: 0;
    padding: 0;
    border: 0;
    background: color-mix(in oklab, var(--color-base-100) 94%, transparent);
    color: var(--color-base-content);
}

.project-gallery-viewer::backdrop {
    background: color-mix(in oklab, var(--color-base-100) 70%, transparent);
    backdrop-filter: blur(6px);
}
</style>
