import {defineConfig} from '@rstest/core';

export default defineConfig({
    coverage: {
        reporters: [
            [
                'html',
                {
                    verbose: true,
                    skipEmpty: false,
                },
            ]
        ],
    },
});
