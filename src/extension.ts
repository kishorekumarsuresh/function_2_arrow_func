import * as vscode from 'vscode';

// This method is called when your extension is activated
export function activate(context: vscode.ExtensionContext) {
    
    // The commandId must match the command field in package.json
    let disposable = vscode.commands.registerCommand('function-to-arrow.convert', () => {
        // Get the active text editor
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active editor found.');
            return; 
        }

        const document = editor.document;
        const selection = editor.selection;

        // Get the highlighted text
        const text = document.getText(selection);

        if (!text) {
            vscode.window.showInformationMessage('Please highlight a function to convert!');
            return;
        }

        // 1. Convert named functions: function myFunc(a, b) { -> const myFunc = (a, b) => {
        let newText = text.replace(
            /function\s+([a-zA-Z_$][0-9a-zA-Z_$]*)\s*\(([^)]*)\)\s*\{/g, 
            'const $1 = ($2) => {'
        );

        // 2. Convert anonymous functions: function(a, b) { -> (a, b) => {
        newText = newText.replace(
            /function\s*\(([^)]*)\)\s*\{/g, 
            '($1) => {'
        );

        // Check if any changes were actually made
        if (text === newText) {
            vscode.window.showInformationMessage('No standard function syntax found in the selection.');
            return;
        }

        // Replace the old text with the new text in the editor
        editor.edit(editBuilder => {
            editBuilder.replace(selection, newText);
        }).then(success => {
            if (success) {
                vscode.window.showInformationMessage('Successfully converted to arrow function!');
            }
        });
    });

    context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}