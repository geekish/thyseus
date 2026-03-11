import { createUnplugin, type UnpluginInstance } from 'unplugin';
import {
	getTransformer,
	type TransformerConfig,
} from '@thyseus/typescript-transformer';
import ts from 'typescript';

type ThyseusPluginConfig = {
	include?: string | string[];
	exclude?: string | string[];
} & TransformerConfig;

export const Thyseus: UnpluginInstance<ThyseusPluginConfig, false> =
	createUnplugin((rawOptions: ThyseusPluginConfig = {}) => {
		const {
			include = 'src/**/*.ts',
			exclude,
			...transformerConfig
		} = rawOptions;

		const createTransformer = getTransformer(transformerConfig);
		const fileIds = new Set<string>();

		const printer = ts.createPrinter();
		let program: ts.Program;
		let transformer: ts.TransformerFactory<any>;

		return {
			name: '@thyseus/rollup-plugin-thyseus',
			version: '0.18.0',

			enforce: 'pre',

			transform: {
				filter: {
					id: { include, exclude },
				},
				// eslint-disable-next-line unused-imports/no-unused-vars
				handler(code, id) {
					if (
						fileIds.has(id) ||
						program?.getSourceFile(id) === undefined
					) {
						program = ts.createProgram(
							[id, ...fileIds],
							{},
							undefined,
							program,
						);
						transformer = createTransformer(program);
					}
					fileIds.add(id);

					const file = program.getSourceFile(id);
					if (file === undefined) {
						return code;
					}

					const result = ts.transform(file, [transformer]);
					const transformed = printer.printFile(result.transformed[0]);
					result.dispose();
					return transformed;
				},
			},
		};
	});
