function adicionarBanco () {
    const container = document.getElementById('container');

    container.insertAdjacentHTML('beforeend', `
        <section>
            <h3>Coloque outro banco aqui</h3>
            <label>Seu banco em SQL SERVER</label><br>
            <input type="file" name="bancos[]" accept=".sql,.txt"><br><br>
        </section>
    `);
}
